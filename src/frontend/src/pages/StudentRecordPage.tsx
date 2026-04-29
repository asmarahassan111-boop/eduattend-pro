import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { AttendanceStatus } from "../backend";
import { Layout } from "../components/Layout";
import {
  useCourses,
  usePrograms,
  useSections,
  useStudentAttendanceSummary,
  useStudents,
} from "../hooks/use-backend";
import { useAppStore } from "../store";
import { ATTENDANCE_STATUS_CONFIG } from "../types";

const THRESHOLD = 75;

// Per-course summary row component
function CourseSummaryRow({
  course,
  studentId,
  index,
}: {
  course: { id: bigint; code: string; name: string; creditHours: bigint };
  studentId: bigint;
  index: number;
}) {
  const { data: summary, isLoading } = useStudentAttendanceSummary(
    studentId,
    course.id,
  );

  const pct = summary?.percentage ?? null;
  const hasData = summary && summary.total > 0n;

  return (
    <TableRow
      data-ocid={`student_record.course_row.${index}`}
      className={
        pct !== null && pct < THRESHOLD ? "bg-red-50/50 hover:bg-red-50/70" : ""
      }
    >
      <TableCell className="py-2">
        <div>
          <Badge variant="secondary" className="font-mono text-xs">
            {course.code}
          </Badge>
        </div>
      </TableCell>
      <TableCell className="py-2 font-medium text-sm">{course.name}</TableCell>
      {isLoading ? (
        <TableCell colSpan={7} className="py-2">
          <Skeleton className="h-5 w-full" />
        </TableCell>
      ) : hasData ? (
        <>
          <TableCell className="py-2 text-center text-emerald-700 font-medium text-sm">
            {summary.present.toString()}
          </TableCell>
          <TableCell className="py-2 text-center text-red-600 font-medium text-sm">
            {summary.absent.toString()}
          </TableCell>
          <TableCell className="py-2 text-center text-amber-600 font-medium text-sm">
            {summary.late.toString()}
          </TableCell>
          <TableCell className="py-2 text-center text-blue-600 font-medium text-sm">
            {summary.leave.toString()}
          </TableCell>
          <TableCell className="py-2 text-center text-orange-600 font-medium text-sm">
            {summary.short.toString()}
          </TableCell>
          <TableCell className="py-2 text-center text-muted-foreground text-sm">
            {summary.total.toString()}
          </TableCell>
          <TableCell className="py-2 text-right">
            <span
              className={`font-bold font-mono text-sm ${
                pct! >= THRESHOLD
                  ? "text-emerald-700"
                  : pct! >= THRESHOLD - 10
                    ? "text-amber-600"
                    : "text-red-600"
              }`}
            >
              {pct!.toFixed(0)}%
            </span>
          </TableCell>
          <TableCell className="py-2 text-center">
            {pct! >= THRESHOLD ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-500 mx-auto" />
            )}
          </TableCell>
        </>
      ) : (
        <TableCell
          colSpan={7}
          className="py-2 text-center text-xs text-muted-foreground"
        >
          No records yet
        </TableCell>
      )}
    </TableRow>
  );
}

export default function StudentRecordPage() {
  const { studentId } = useParams({ from: "/records/$studentId" });
  const studentIdBigInt = BigInt(studentId);

  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { selectedProgramId, selectedSectionId } = useAppStore();
  const { data: students = [] } = useStudents(
    selectedProgramId,
    selectedSectionId,
  );
  const { data: programs = [] } = usePrograms();
  const { data: sections = [] } = useSections(selectedProgramId);

  const student = students.find((s) => s.id === studentIdBigInt);

  const program = programs.find((p) => p.id === student?.programId);
  const section = sections.find((s) => s.id === student?.sectionId);

  // Overall summary across all courses — use first course for primary badge
  const { data: primarySummary } = useStudentAttendanceSummary(
    studentIdBigInt,
    courses[0]?.id ?? null,
  );

  const overallPct = primarySummary?.percentage ?? null;
  const pctColor =
    overallPct === null
      ? "text-muted-foreground"
      : overallPct >= THRESHOLD
        ? "text-emerald-700"
        : overallPct >= THRESHOLD - 10
          ? "text-amber-600"
          : "text-red-600";

  const pctBadgeVariant =
    overallPct === null
      ? "secondary"
      : overallPct >= THRESHOLD
        ? "default"
        : "destructive";

  return (
    <Layout
      title={student?.name ?? `Student #${studentId}`}
      subtitle="Attendance record & course-wise breakdown"
      actions={
        <Link to="/records">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            data-ocid="student_record.back_button"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Button>
        </Link>
      }
    >
      <div className="max-w-4xl space-y-5" data-ocid="student_record.page">
        {/* Student Header Card */}
        <Card className="border-border shadow-subtle">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-xl font-bold shrink-0">
                {student?.name.slice(0, 2).toUpperCase() ?? "??"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      {student?.name ?? `Student #${studentId}`}
                    </h2>
                    <p className="text-sm text-muted-foreground font-mono">
                      Roll No: {student?.rollNumber ?? "—"}
                    </p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      {program && (
                        <Badge variant="secondary" className="text-xs">
                          {program.name}
                        </Badge>
                      )}
                      {section && (
                        <Badge variant="outline" className="text-xs">
                          {section.name}
                        </Badge>
                      )}
                      {student?.email && (
                        <span className="text-xs text-muted-foreground">
                          {student.email}
                        </span>
                      )}
                    </div>
                  </div>
                  {overallPct !== null && (
                    <div className="text-right shrink-0">
                      <div
                        className={`font-display text-3xl font-bold ${pctColor}`}
                      >
                        {overallPct.toFixed(0)}%
                      </div>
                      <Badge variant={pctBadgeVariant} className="text-xs mt-1">
                        {overallPct >= THRESHOLD
                          ? "Above Threshold"
                          : "Short Attendance"}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course-wise Attendance Breakdown */}
        <Card
          className="border-border shadow-subtle"
          data-ocid="student_record.course_breakdown"
        >
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Course-wise Attendance Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 px-0 pb-0">
            {coursesLoading ? (
              <div className="px-4 space-y-2 pb-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full rounded" />
                ))}
              </div>
            ) : courses.length === 0 ? (
              <div
                data-ocid="student_record.courses.empty_state"
                className="flex flex-col items-center gap-2 py-10 text-center px-6"
              >
                <BarChart3 className="h-8 w-8 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  No courses configured yet
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 hover:bg-muted/40">
                      <TableHead className="py-2 text-xs w-24">Code</TableHead>
                      <TableHead className="py-2 text-xs">
                        Course Name
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-12">
                        P
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-12">
                        A
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-12">
                        L
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-12">
                        Lv
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-12">
                        Sh
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-14">
                        Tot
                      </TableHead>
                      <TableHead className="py-2 text-xs text-right w-16">
                        %
                      </TableHead>
                      <TableHead className="py-2 text-xs text-center w-10">
                        <span className="sr-only">Status</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course, idx) => (
                      <CourseSummaryRow
                        key={course.id.toString()}
                        course={course}
                        studentId={studentIdBigInt}
                        index={idx + 1}
                      />
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Legend */}
            {courses.length > 0 && (
              <div className="px-4 py-2.5 bg-muted/20 border-t border-border flex items-center gap-4 flex-wrap">
                <span className="text-[10px] text-muted-foreground font-medium">
                  P=Present · A=Absent · L=Late · Lv=Leave · Sh=Short
                </span>
                <span className="ml-auto text-[10px] flex items-center gap-1 text-red-500">
                  <AlertTriangle className="h-3 w-3" /> Below {THRESHOLD}%
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Attendance Percentage Summary (Primary Course) */}
        {primarySummary && primarySummary.total > 0n && (
          <Card
            className="border-border shadow-subtle"
            data-ocid="student_record.summary_section"
          >
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Quick Summary — {courses[0]?.name ?? "Primary Course"}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-6 mb-4">
                {/* Circle */}
                <div className="relative flex items-center justify-center h-20 w-20 shrink-0">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                    <title>Attendance {overallPct?.toFixed(0)}%</title>
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-muted/30"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 32}`}
                      strokeDashoffset={`${2 * Math.PI * 32 * (1 - (overallPct ?? 0) / 100)}`}
                      className={pctColor}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    className={`absolute text-sm font-bold font-display ${pctColor}`}
                  >
                    {overallPct?.toFixed(0)}%
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {overallPct !== null && overallPct >= THRESHOLD
                      ? "✓ Above minimum requirement"
                      : "⚠ Below attendance threshold"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Minimum required: {THRESHOLD}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[
                  {
                    key: "present",
                    label: "Present",
                    val: primarySummary.present,
                    status: AttendanceStatus.Present,
                  },
                  {
                    key: "absent",
                    label: "Absent",
                    val: primarySummary.absent,
                    status: AttendanceStatus.Absent,
                  },
                  {
                    key: "late",
                    label: "Late",
                    val: primarySummary.late,
                    status: AttendanceStatus.Late,
                  },
                  {
                    key: "leave",
                    label: "Leave",
                    val: primarySummary.leave,
                    status: AttendanceStatus.Leave,
                  },
                  {
                    key: "short",
                    label: "Short",
                    val: primarySummary.short,
                    status: AttendanceStatus.Short,
                  },
                  {
                    key: "total",
                    label: "Total",
                    val: primarySummary.total,
                    status: null,
                  },
                ].map((item) => {
                  const config = item.status
                    ? ATTENDANCE_STATUS_CONFIG[item.status]
                    : null;
                  return (
                    <Card key={item.key} className="border-border">
                      <CardContent className="p-2.5 text-center">
                        {config ? (
                          <span
                            className={`inline-block text-[10px] font-medium px-1.5 py-0.5 rounded mb-1 ${config.bgColor} ${config.color}`}
                          >
                            {item.label}
                          </span>
                        ) : (
                          <p className="text-[10px] text-muted-foreground mb-1">
                            {item.label}
                          </p>
                        )}
                        <p className="font-display text-xl font-bold text-foreground">
                          {item.val.toString()}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
