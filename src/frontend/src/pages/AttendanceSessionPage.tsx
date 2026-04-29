import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  CalendarOff,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Printer,
  Search,
  Users,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AttendanceStatus } from "../backend";
import { Layout } from "../components/Layout";
import {
  useAttendanceRecords,
  useCreateOrUpdateAttendanceRecord,
  useStudents,
} from "../hooks/use-backend";
import { useAppStore } from "../store";
import type { AttendanceRecord, Student } from "../types";
import { ATTENDANCE_STATUS_CONFIG } from "../types";

// ─── Status Button Config ──────────────────────────────────────────────────────

const STATUS_BUTTONS: {
  status: AttendanceStatus;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
}[] = [
  {
    status: AttendanceStatus.Present,
    label: "Present",
    shortLabel: "P",
    icon: CheckCircle2,
  },
  {
    status: AttendanceStatus.Absent,
    label: "Absent",
    shortLabel: "A",
    icon: XCircle,
  },
  {
    status: AttendanceStatus.Late,
    label: "Late",
    shortLabel: "L",
    icon: Clock,
  },
  {
    status: AttendanceStatus.Leave,
    label: "Leave",
    shortLabel: "V",
    icon: CalendarOff,
  },
  {
    status: AttendanceStatus.Short,
    label: "Short",
    shortLabel: "S",
    icon: AlertCircle,
  },
];

// ─── Summary Stats ─────────────────────────────────────────────────────────────

function SessionSummaryBar({
  students,
  records,
}: {
  students: Student[];
  records: AttendanceRecord[];
}) {
  const counts = {
    total: students.length,
    present: records.filter((r) => r.status === AttendanceStatus.Present)
      .length,
    absent: records.filter((r) => r.status === AttendanceStatus.Absent).length,
    late: records.filter((r) => r.status === AttendanceStatus.Late).length,
    leave: records.filter((r) => r.status === AttendanceStatus.Leave).length,
    short: records.filter((r) => r.status === AttendanceStatus.Short).length,
    marked: records.length,
  };

  const summaryItems = [
    {
      key: "total",
      label: "Total",
      value: counts.total,
      color: "text-foreground",
      bg: "bg-muted/40",
    },
    {
      key: "present",
      label: "Present",
      value: counts.present,
      color: "text-emerald-700",
      bg: "bg-emerald-50 border-emerald-100",
    },
    {
      key: "absent",
      label: "Absent",
      value: counts.absent,
      color: "text-red-700",
      bg: "bg-red-50 border-red-100",
    },
    {
      key: "late",
      label: "Late",
      value: counts.late,
      color: "text-amber-700",
      bg: "bg-amber-50 border-amber-100",
    },
    {
      key: "leave",
      label: "Leave",
      value: counts.leave,
      color: "text-blue-700",
      bg: "bg-blue-50 border-blue-100",
    },
    {
      key: "short",
      label: "Short",
      value: counts.short,
      color: "text-orange-700",
      bg: "bg-orange-50 border-orange-100",
    },
  ];

  return (
    <div
      className="grid grid-cols-3 sm:grid-cols-6 gap-2"
      data-ocid="attendance_session.summary"
    >
      {summaryItems.map((item) => (
        <Card key={item.key} className={cn("border shadow-subtle", item.bg)}>
          <CardContent className="p-3 text-center">
            <p className={cn("font-display text-2xl font-bold", item.color)}>
              {item.value}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{item.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ─── Auto-save Indicator ───────────────────────────────────────────────────────

function AutoSaveIndicator({ saving }: { saving: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 text-xs transition-smooth",
        saving ? "text-amber-600" : "text-emerald-600",
      )}
      data-ocid="attendance_session.auto_save_indicator"
    >
      {saving ? (
        <>
          <Loader2 className="h-3 w-3 animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <Check className="h-3 w-3" />
          All changes saved
        </>
      )}
    </div>
  );
}

// ─── Student Row ───────────────────────────────────────────────────────────────

interface StudentRowProps {
  student: Student;
  sessionId: bigint;
  existingRecord?: AttendanceRecord;
  index: number;
  onSavingChange: (saving: boolean) => void;
}

function StudentRow({
  student,
  sessionId,
  existingRecord,
  index,
  onSavingChange,
}: StudentRowProps) {
  const [status, setStatus] = useState<AttendanceStatus | null>(
    existingRecord?.status ?? null,
  );
  const [leaveReason, setLeaveReason] = useState(
    existingRecord?.leaveReason ?? "",
  );
  const [remarks, setRemarks] = useState(existingRecord?.remarks ?? "");
  const mutation = useCreateOrUpdateAttendanceRecord();
  const leaveReasonTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const remarksTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync when existing record changes (e.g. from bulk action)
  useEffect(() => {
    if (existingRecord?.status !== undefined) {
      setStatus(existingRecord.status);
    }
  }, [existingRecord?.status]);

  async function saveRecord(
    newStatus: AttendanceStatus,
    lr: string,
    rm: string,
  ) {
    onSavingChange(true);
    try {
      const result = await mutation.mutateAsync({
        sessionId,
        studentId: student.id,
        status: newStatus,
        leaveReason: lr || null,
        remarks: rm || null,
      });
      if (result.__kind__ === "err") {
        toast.error(`Failed: ${result.err}`);
      }
    } finally {
      onSavingChange(false);
    }
  }

  async function handleStatus(newStatus: AttendanceStatus) {
    setStatus(newStatus);
    await saveRecord(newStatus, leaveReason, remarks);
  }

  function handleLeaveReasonChange(val: string) {
    setLeaveReason(val);
    if (status) {
      if (leaveReasonTimerRef.current)
        clearTimeout(leaveReasonTimerRef.current);
      leaveReasonTimerRef.current = setTimeout(() => {
        saveRecord(status, val, remarks);
      }, 800);
    }
  }

  function handleRemarksChange(val: string) {
    setRemarks(val);
    if (status) {
      if (remarksTimerRef.current) clearTimeout(remarksTimerRef.current);
      remarksTimerRef.current = setTimeout(() => {
        saveRecord(status, leaveReason, val);
      }, 800);
    }
  }

  const statusConfig = status ? ATTENDANCE_STATUS_CONFIG[status] : null;
  const isLeave = status === AttendanceStatus.Leave;

  return (
    <tr
      data-ocid={`attendance_session.student.item.${index}`}
      className="border-b border-border hover:bg-muted/20 transition-smooth group"
    >
      {/* Roll No */}
      <td className="px-3 py-2.5 w-16 text-center">
        <span className="font-mono text-xs font-semibold text-muted-foreground">
          {student.rollNumber}
        </span>
      </td>

      {/* Name */}
      <td className="px-3 py-2.5 min-w-0">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold font-display">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-foreground font-body truncate">
            {student.name}
          </span>
          {statusConfig && (
            <Badge
              className={cn(
                "text-xs px-1.5 py-0 border hidden sm:inline-flex shrink-0",
                statusConfig.bgColor,
                statusConfig.color,
                statusConfig.borderColor,
              )}
            >
              {statusConfig.label}
            </Badge>
          )}
        </div>
      </td>

      {/* Status Buttons */}
      <td className="px-3 py-2.5">
        <fieldset
          className="flex items-center gap-1 border-0 p-0 m-0"
          aria-label="Attendance status"
        >
          {STATUS_BUTTONS.map(({ status: s, label, shortLabel }) => {
            const cfg = ATTENDANCE_STATUS_CONFIG[s];
            const isActive = status === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => handleStatus(s)}
                data-ocid={`attendance_session.${label.toLowerCase()}_button.${index}`}
                title={label}
                aria-pressed={isActive}
                className={cn(
                  "h-7 min-w-[2rem] px-1.5 rounded-md text-xs font-semibold border transition-smooth",
                  isActive
                    ? cn(cfg.bgColor, cfg.borderColor, cfg.color)
                    : "border-border text-muted-foreground hover:bg-muted",
                )}
              >
                {shortLabel}
              </button>
            );
          })}
        </fieldset>
      </td>

      {/* Leave Reason (inline, only when Leave selected) */}
      <td className="px-3 py-2.5 w-44 hidden md:table-cell">
        {isLeave ? (
          <Input
            placeholder="Reason..."
            value={leaveReason}
            onChange={(e) => handleLeaveReasonChange(e.target.value)}
            className="h-7 text-xs"
            data-ocid={`attendance_session.leave_reason.${index}`}
          />
        ) : (
          <Input
            placeholder="Remarks..."
            value={remarks}
            onChange={(e) => handleRemarksChange(e.target.value)}
            className="h-7 text-xs"
            data-ocid={`attendance_session.remarks.${index}`}
          />
        )}
      </td>

      {/* Saving indicator */}
      <td className="px-3 py-2.5 w-8 text-center">
        {mutation.isPending && (
          <Loader2 className="h-3 w-3 animate-spin text-muted-foreground mx-auto" />
        )}
      </td>
    </tr>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AttendanceSessionPage() {
  const { sessionId } = useParams({ from: "/attendance/$sessionId" });
  const sessionIdBigInt = BigInt(sessionId);
  const { selectedProgramId, selectedSectionId } = useAppStore();
  const [search, setSearch] = useState("");
  const [globalSaving, setGlobalSaving] = useState(false);
  const savingCountRef = useRef(0);

  const { data: records = [], isLoading: recordsLoading } =
    useAttendanceRecords(sessionIdBigInt);
  const { data: students = [], isLoading: studentsLoading } = useStudents(
    selectedProgramId,
    selectedSectionId,
  );
  const markAll = useCreateOrUpdateAttendanceRecord();

  const recordMap = new Map(records.map((r) => [r.studentId.toString(), r]));

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSavingChange = useCallback((saving: boolean) => {
    savingCountRef.current = Math.max(
      0,
      savingCountRef.current + (saving ? 1 : -1),
    );
    setGlobalSaving(savingCountRef.current > 0);
  }, []);

  async function handleMarkAllPresent() {
    if (!students.length) return;
    setGlobalSaving(true);
    let failed = 0;
    for (const student of students) {
      const result = await markAll.mutateAsync({
        sessionId: sessionIdBigInt,
        studentId: student.id,
        status: AttendanceStatus.Present,
        leaveReason: null,
        remarks: null,
      });
      if (result.__kind__ === "err") failed++;
    }
    setGlobalSaving(false);
    if (failed > 0) {
      toast.error(`${failed} records failed to save`);
    } else {
      toast.success(`All ${students.length} students marked as Present`);
    }
  }

  async function handleClearAll() {
    toast.info("Use individual status buttons to update attendance.");
  }

  function handlePrint() {
    window.print();
  }

  const isLoading = studentsLoading || recordsLoading;
  const markedCount = records.length;

  return (
    <Layout
      title="Mark Attendance"
      subtitle={`Session #${sessionId}`}
      actions={
        <div className="flex items-center gap-2">
          <AutoSaveIndicator saving={globalSaving} />
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="h-8 gap-1.5 hidden sm:flex"
            data-ocid="attendance_session.print_button"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </Button>
        </div>
      }
    >
      <div className="space-y-4" data-ocid="attendance_session.page">
        {/* Summary Row */}
        {isLoading ? (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : (
          <SessionSummaryBar students={students} records={records} />
        )}

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              data-ocid="attendance_session.search_input"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllPresent}
              disabled={markAll.isPending || isLoading}
              className="h-8 text-xs gap-1.5"
              data-ocid="attendance_session.mark_all_present_button"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              All Present
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="h-8 text-xs gap-1.5 text-muted-foreground"
              data-ocid="attendance_session.clear_all_button"
            >
              <XCircle className="h-3.5 w-3.5" />
              Clear
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="h-8 gap-1.5 sm:hidden"
              data-ocid="attendance_session.print_button_mobile"
            >
              <Printer className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Register Table */}
        <Card className="border-border shadow-subtle overflow-hidden">
          <CardHeader className="pb-3 border-b border-border bg-muted/20">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Attendance Register
                <Badge variant="secondary" className="text-xs ml-1">
                  {filteredStudents.length} students
                </Badge>
              </CardTitle>
              <span className="text-xs text-muted-foreground">
                {markedCount} of {students.length} marked
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="space-y-0">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-3 border-b border-border"
                  >
                    <Skeleton className="h-7 w-12 rounded" />
                    <Skeleton className="h-7 w-7 rounded-full" />
                    <Skeleton className="h-4 flex-1 max-w-40" />
                    <div className="flex gap-1 ml-auto">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <Skeleton key={j} className="h-7 w-8 rounded-md" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredStudents.length === 0 ? (
              <div
                data-ocid="attendance_session.empty_state"
                className="flex flex-col items-center gap-3 py-12 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Users className="h-6 w-6 text-muted-foreground/50" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {search
                      ? "No students match your search"
                      : "No students in this section"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {search
                      ? "Try a different name or roll number"
                      : "Students must be added via the Admin panel"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table
                  className="w-full text-sm"
                  data-ocid="attendance_session.table"
                >
                  <thead>
                    <tr className="border-b border-border bg-muted/10">
                      <th className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground w-16">
                        Roll
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">
                        Student Name
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">
                        Status
                        <span className="ml-1 text-muted-foreground/60 font-normal hidden sm:inline">
                          P · A · L · V · S
                        </span>
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden md:table-cell w-44">
                        Reason / Remarks
                      </th>
                      <th className="px-3 py-2 w-8" />
                    </tr>
                  </thead>
                  <tbody data-ocid="attendance_session.list">
                    {filteredStudents.map((student, idx) => (
                      <StudentRow
                        key={student.id.toString()}
                        student={student}
                        sessionId={sessionIdBigInt}
                        existingRecord={recordMap.get(student.id.toString())}
                        index={idx + 1}
                        onSavingChange={handleSavingChange}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Print View: hidden on screen, visible on print */}
        <div className="hidden print:block mt-4 text-xs text-muted-foreground text-center">
          <p>
            Session #{sessionId} — Printed on {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </Layout>
  );
}
