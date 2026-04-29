import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Printer,
  Search,
  TrendingDown,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import {
  useCourses,
  usePrograms,
  useSections,
  useStudentAttendanceSummary,
  useStudents,
} from "../hooks/use-backend";
import { useAppStore } from "../store";
import type { Student } from "../types";

// Default attendance threshold
const DEFAULT_THRESHOLD = 75;

// Compact row that fetches its own summary per student
function StudentRow({
  student,
  courseId,
  threshold,
  index,
}: {
  student: Student;
  courseId: bigint | null;
  threshold: number;
  index: number;
}) {
  const { data: summary } = useStudentAttendanceSummary(student.id, courseId);

  const pct = summary?.percentage ?? null;
  const isBelow = pct !== null && pct < threshold;
  const isAtRisk = pct !== null && pct < threshold + 10 && pct >= threshold;

  return (
    <Link
      to="/records/$studentId"
      params={{ studentId: student.id.toString() }}
      data-ocid={`records.student.item.${index}`}
    >
      <div
        className={`grid grid-cols-[2rem_1fr_repeat(6,_minmax(0,1fr))_4rem_3.5rem] gap-2 items-center px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-smooth text-sm cursor-pointer
          ${isBelow ? "bg-red-50/60 hover:bg-red-50/80" : isAtRisk ? "bg-amber-50/40 hover:bg-amber-50/60" : ""}`}
      >
        {/* Index */}
        <span className="text-xs text-muted-foreground font-mono">{index}</span>

        {/* Name + roll */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold font-display shrink-0">
            {student.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate text-xs">
              {student.name}
            </p>
            <p className="text-[10px] text-muted-foreground font-mono">
              {student.rollNumber}
            </p>
          </div>
        </div>

        {/* Present */}
        <span className="text-center text-xs text-emerald-700 font-medium">
          {summary ? summary.present.toString() : "—"}
        </span>
        {/* Absent */}
        <span className="text-center text-xs text-red-600 font-medium">
          {summary ? summary.absent.toString() : "—"}
        </span>
        {/* Late */}
        <span className="text-center text-xs text-amber-600 font-medium">
          {summary ? summary.late.toString() : "—"}
        </span>
        {/* Leave */}
        <span className="text-center text-xs text-blue-600 font-medium">
          {summary ? summary.leave.toString() : "—"}
        </span>
        {/* Short */}
        <span className="text-center text-xs text-orange-600 font-medium">
          {summary ? summary.short.toString() : "—"}
        </span>
        {/* Total */}
        <span className="text-center text-xs text-muted-foreground">
          {summary ? summary.total.toString() : "—"}
        </span>

        {/* Percentage */}
        {pct !== null ? (
          <span
            className={`text-center text-xs font-bold font-mono ${
              pct >= threshold
                ? "text-emerald-700"
                : pct >= threshold - 10
                  ? "text-amber-600"
                  : "text-red-600"
            }`}
          >
            {pct.toFixed(0)}%
          </span>
        ) : (
          <span className="text-center text-xs text-muted-foreground">—</span>
        )}

        {/* Alert / chevron */}
        {isBelow ? (
          <AlertTriangle className="h-3.5 w-3.5 text-red-500 mx-auto" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground mx-auto" />
        )}
      </div>
    </Link>
  );
}

export default function RecordsPage() {
  const {
    selectedProgramId,
    selectedSectionId,
    selectedCourseId,
    setSelectedProgramId,
    setSelectedSectionId,
    setSelectedCourseId,
  } = useAppStore();
  const [search, setSearch] = useState("");
  const [threshold] = useState(DEFAULT_THRESHOLD);

  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [], isLoading: sectionsLoading } =
    useSections(selectedProgramId);
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: students = [], isLoading: studentsLoading } = useStudents(
    selectedProgramId,
    selectedSectionId,
  );

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(search.toLowerCase()),
  );

  const selectedProgram = programs.find((p) => p.id === selectedProgramId);
  const selectedSection = sections.find((s) => s.id === selectedSectionId);
  const selectedCourse = courses.find((c) => c.id === selectedCourseId);

  function handlePrint() {
    window.print();
  }

  const hasFilters = !!selectedProgramId && !!selectedSectionId;

  return (
    <Layout
      title="Attendance Records"
      subtitle="Browse student records, history, and attendance summaries"
      actions={
        hasFilters ? (
          <Button
            size="sm"
            variant="outline"
            className="h-8 gap-1.5 text-xs"
            onClick={handlePrint}
            data-ocid="records.print_button"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Print</span>
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-5" data-ocid="records.page">
        {/* Filter Bar */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="font-display text-xs uppercase tracking-wide text-muted-foreground">
              Smart Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* Program */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  Program
                </Label>
                {programsLoading ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={selectedProgramId?.toString() ?? ""}
                    onValueChange={(v) => setSelectedProgramId(BigInt(v))}
                  >
                    <SelectTrigger data-ocid="records.program_select">
                      <SelectValue placeholder="All programs" />
                    </SelectTrigger>
                    <SelectContent>
                      {programs.map((p) => (
                        <SelectItem
                          key={p.id.toString()}
                          value={p.id.toString()}
                        >
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {/* Section */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  Section
                </Label>
                {sectionsLoading ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={selectedSectionId?.toString() ?? ""}
                    onValueChange={(v) => setSelectedSectionId(BigInt(v))}
                    disabled={!selectedProgramId}
                  >
                    <SelectTrigger data-ocid="records.section_select">
                      <SelectValue
                        placeholder={
                          selectedProgramId
                            ? "Select section"
                            : "Select program first"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {sections.map((s) => (
                        <SelectItem
                          key={s.id.toString()}
                          value={s.id.toString()}
                        >
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {/* Course (for summary column) */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  Course (for attendance %)
                </Label>
                {coursesLoading ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={selectedCourseId?.toString() ?? ""}
                    onValueChange={(v) => setSelectedCourseId(BigInt(v))}
                    disabled={!selectedProgramId}
                  >
                    <SelectTrigger data-ocid="records.course_select">
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((c) => (
                        <SelectItem
                          key={c.id.toString()}
                          value={c.id.toString()}
                        >
                          [{c.code}] {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        {hasFilters && (
          <div
            className="grid grid-cols-3 gap-3"
            data-ocid="records.summary_section"
          >
            <Card className="border-border shadow-subtle">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">
                    {filteredStudents.length}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Total Students
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border shadow-subtle">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
                  <BookOpen className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">
                    {selectedCourse?.code ?? "—"}
                  </p>
                  <p className="text-xs text-muted-foreground">Active Course</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border shadow-subtle">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
                  <TrendingDown className="h-4 w-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">
                    {threshold}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Min. Threshold
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by student name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="records.search_input"
          />
        </div>

        {/* Attendance Table */}
        <Card
          className="border-border shadow-subtle"
          data-ocid="records.students.list"
        >
          {/* Table Header */}
          <CardHeader className="pb-0 px-4 pt-4 border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                {hasFilters ? (
                  <span>
                    {selectedProgram?.name ?? "Program"} —{" "}
                    {selectedSection?.name ?? "Section"}
                  </span>
                ) : (
                  "Students"
                )}
                <Badge variant="secondary" className="text-xs font-mono">
                  {filteredStudents.length}
                </Badge>
              </CardTitle>
              {hasFilters && selectedCourseId && (
                <Badge variant="outline" className="text-xs font-mono">
                  {selectedCourse?.code}
                </Badge>
              )}
            </div>
          </CardHeader>

          {/* Column headers */}
          {hasFilters && filteredStudents.length > 0 && (
            <div className="grid grid-cols-[2rem_1fr_repeat(6,_minmax(0,1fr))_4rem_3.5rem] gap-2 items-center px-4 py-2 bg-muted/40 text-[10px] uppercase tracking-wide font-medium text-muted-foreground border-b border-border">
              <span>#</span>
              <span>Student</span>
              <span className="text-center">P</span>
              <span className="text-center">A</span>
              <span className="text-center">L</span>
              <span className="text-center">Lv</span>
              <span className="text-center">Sh</span>
              <span className="text-center">Tot</span>
              <span className="text-center">%</span>
              <span className="text-center">!</span>
            </div>
          )}

          <CardContent className="pt-0 px-0 pb-0">
            {!hasFilters ? (
              <div
                data-ocid="records.empty_state"
                className="flex flex-col items-center gap-3 py-12 text-center px-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                  <BookOpen className="h-7 w-7 text-muted-foreground/50" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Select a program and section
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Use the filters above to view student records
                  </p>
                </div>
              </div>
            ) : studentsLoading ? (
              <div className="space-y-0">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="px-4 py-3 border-b border-border">
                    <Skeleton className="h-8 w-full rounded" />
                  </div>
                ))}
              </div>
            ) : filteredStudents.length === 0 ? (
              <div
                data-ocid="records.students.empty_state"
                className="py-10 text-center"
              >
                <p className="text-sm text-muted-foreground">
                  No students found
                </p>
              </div>
            ) : (
              <div>
                {filteredStudents.map((student, idx) => (
                  <StudentRow
                    key={student.id.toString()}
                    student={student}
                    courseId={selectedCourseId}
                    threshold={threshold}
                    index={idx + 1}
                  />
                ))}
              </div>
            )}
          </CardContent>

          {/* Legend */}
          {hasFilters && filteredStudents.length > 0 && (
            <div className="px-4 py-2.5 bg-muted/20 border-t border-border flex items-center gap-4 flex-wrap">
              <span className="text-[10px] text-muted-foreground font-medium">
                Legend:
              </span>
              {[
                { label: "P = Present", color: "text-emerald-700" },
                { label: "A = Absent", color: "text-red-600" },
                { label: "L = Late", color: "text-amber-600" },
                { label: "Lv = Leave", color: "text-blue-600" },
                { label: "Sh = Short", color: "text-orange-600" },
              ].map((l) => (
                <span
                  key={l.label}
                  className={`text-[10px] font-medium ${l.color}`}
                >
                  {l.label}
                </span>
              ))}
              <span className="ml-auto text-[10px] text-red-500 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                Below {threshold}% threshold
              </span>
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}
