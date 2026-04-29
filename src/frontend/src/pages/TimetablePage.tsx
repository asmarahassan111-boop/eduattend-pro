import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Calendar,
  Clock,
  Edit2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useAddTimetableEntry,
  useCourses,
  usePrograms,
  useSections,
  useTimetableEntries,
} from "../hooks/use-backend";
import type { TimetableEntry } from "../hooks/use-backend";
import { useAppStore } from "../store";

// ─── Constants ───────────────────────────────────────────────────────────────

const DAYS_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WORK_DAYS = [1, 2, 3, 4, 5]; // Mon–Fri

const DEFAULT_TIMES: Record<number, { start: string; end: string }> = {
  1: { start: "08:00", end: "09:00" },
  2: { start: "09:00", end: "10:00" },
  3: { start: "10:00", end: "11:00" },
  4: { start: "11:00", end: "12:00" },
  5: { start: "12:30", end: "13:30" },
  6: { start: "13:30", end: "14:30" },
  7: { start: "14:30", end: "15:30" },
  8: { start: "15:30", end: "16:30" },
};

type ViewMode = "weekly" | "day" | "period";

// ─── Slot Modal ───────────────────────────────────────────────────────────────

interface SlotModalProps {
  open: boolean;
  onClose: () => void;
  day: number;
  period: number;
  existingEntry: TimetableEntry | null;
  courses: Array<{ id: bigint; code: string; name: string }>;
  programId: bigint | null;
  sectionId: bigint | null;
  onSave: (entry: TimetableEntry) => void;
  onDelete?: () => void;
  isSaving: boolean;
}

function SlotModal({
  open,
  onClose,
  day,
  period,
  existingEntry,
  courses,
  programId,
  sectionId,
  onSave,
  onDelete,
  isSaving,
}: SlotModalProps) {
  const [formDay, setFormDay] = useState(day.toString());
  const [formPeriod, setFormPeriod] = useState(period.toString());
  const [formCourseId, setFormCourseId] = useState("");
  const [formStart, setFormStart] = useState("");
  const [formEnd, setFormEnd] = useState("");
  const [formRoom, setFormRoom] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setFormDay(day.toString());
      setFormPeriod(period.toString());
      setConfirmDelete(false);
      setError(null);
      if (existingEntry) {
        setFormCourseId(existingEntry.courseId.toString());
        setFormStart(existingEntry.startTime);
        setFormEnd(existingEntry.endTime);
        setFormRoom("");
        setFormNotes("");
      } else {
        setFormCourseId(courses[0]?.id.toString() ?? "");
        const defaults = DEFAULT_TIMES[period] ?? {
          start: "08:00",
          end: "09:00",
        };
        setFormStart(defaults.start);
        setFormEnd(defaults.end);
        setFormRoom("");
        setFormNotes("");
      }
    }
  }, [open, day, period, existingEntry, courses]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!formCourseId) {
      setError("Please select a course.");
      return;
    }
    if (!programId || !sectionId) {
      setError("Please select a program and section first.");
      return;
    }
    if (!formStart || !formEnd) {
      setError("Please enter start and end times.");
      return;
    }

    // Build entry matching TimetableEntry interface from backend.d.ts
    const entry: TimetableEntry = {
      id: 0n,
      dayOfWeek: BigInt(formDay),
      lectureNumber: BigInt(formPeriod),
      startTime: formStart,
      endTime: formEnd,
      courseId: BigInt(formCourseId),
      sectionId,
      programId,
      lecturerPrincipal: {
        toText: () => "2vxsx-fae",
      } as TimetableEntry["lecturerPrincipal"],
      isBreak: false,
    };
    onSave(entry);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="timetable.slot_dialog">
        <DialogHeader>
          <DialogTitle className="font-display text-base">
            {existingEntry ? "Edit Slot" : "Add Slot"} —{" "}
            {DAYS_FULL[Number.parseInt(formDay)]}, Period {formPeriod}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Day</Label>
              <Select value={formDay} onValueChange={setFormDay}>
                <SelectTrigger data-ocid="timetable.slot_day_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {WORK_DAYS.map((d) => (
                    <SelectItem key={d} value={d.toString()}>
                      {DAYS_FULL[d]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Period</Label>
              <Select
                value={formPeriod}
                onValueChange={(v) => {
                  setFormPeriod(v);
                  const t = DEFAULT_TIMES[Number.parseInt(v)];
                  if (t && !existingEntry) {
                    setFormStart(t.start);
                    setFormEnd(t.end);
                  }
                }}
              >
                <SelectTrigger data-ocid="timetable.slot_period_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                    <SelectItem key={p} value={p.toString()}>
                      Period {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Course</Label>
            <Select value={formCourseId} onValueChange={setFormCourseId}>
              <SelectTrigger data-ocid="timetable.slot_course_select">
                <SelectValue placeholder="Select course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((c) => (
                  <SelectItem key={c.id.toString()} value={c.id.toString()}>
                    {c.code} — {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Start Time
              </Label>
              <Input
                type="time"
                value={formStart}
                onChange={(e) => setFormStart(e.target.value)}
                data-ocid="timetable.slot_start_input"
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">End Time</Label>
              <Input
                type="time"
                value={formEnd}
                onChange={(e) => setFormEnd(e.target.value)}
                data-ocid="timetable.slot_end_input"
                className="h-9"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Room (optional)
            </Label>
            <Input
              placeholder="e.g. Lab 3, Room 201"
              value={formRoom}
              onChange={(e) => setFormRoom(e.target.value)}
              data-ocid="timetable.slot_room_input"
              className="h-9"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Notes (optional)
            </Label>
            <Input
              placeholder="Any additional notes"
              value={formNotes}
              onChange={(e) => setFormNotes(e.target.value)}
              data-ocid="timetable.slot_notes_input"
              className="h-9"
            />
          </div>

          {error && (
            <div
              data-ocid="timetable.slot_error_state"
              className="flex items-center gap-2 rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-destructive shrink-0" />
              <p className="text-xs text-destructive">{error}</p>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-1">
            {existingEntry && onDelete ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-destructive">
                    Delete this slot?
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    className="h-7 text-xs"
                    onClick={onDelete}
                    data-ocid="timetable.slot_confirm_button"
                  >
                    Yes, delete
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                    onClick={() => setConfirmDelete(false)}
                    data-ocid="timetable.slot_cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/5"
                  onClick={() => setConfirmDelete(true)}
                  data-ocid="timetable.slot_delete_button"
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                </Button>
              )
            ) : (
              <div />
            )}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 text-xs"
                onClick={onClose}
                data-ocid="timetable.slot_close_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="h-8 text-xs"
                disabled={isSaving}
                data-ocid="timetable.slot_submit_button"
              >
                {isSaving ? "Saving…" : existingEntry ? "Update" : "Add Slot"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Weekly Grid ──────────────────────────────────────────────────────────────

interface GridCellProps {
  entry: TimetableEntry | undefined;
  course: { id: bigint; code: string; name: string } | undefined;
  onClick: () => void;
  onDelete: () => void;
  isAdmin: boolean;
}

function GridCell({
  entry,
  course,
  onClick,
  onDelete,
  isAdmin,
}: GridCellProps) {
  if (!entry) {
    return (
      <td className="border border-border p-0 align-top">
        <button
          type="button"
          className="w-full h-14 flex items-center justify-center hover:bg-primary/5 transition-colors group"
          onClick={onClick}
          aria-label="Add slot"
        >
          <Plus className="h-3.5 w-3.5 text-primary/30 group-hover:text-primary/70 transition-colors" />
        </button>
      </td>
    );
  }

  if (entry.isBreak) {
    return (
      <td className="border border-border px-2 py-1.5 text-center bg-muted/20">
        <span className="text-xs font-medium text-muted-foreground">Break</span>
      </td>
    );
  }

  return (
    <td className="border border-border p-0 align-top group">
      <button
        type="button"
        className="w-full h-full px-1.5 py-1.5 hover:bg-primary/5 transition-colors text-left relative"
        onClick={onClick}
        aria-label={`Edit ${course?.name ?? "slot"}`}
      >
        <Badge
          variant="secondary"
          className="text-[10px] mb-0.5 w-full justify-center font-mono"
        >
          {course?.code ?? "???"}
        </Badge>
        <p className="text-[10px] font-medium text-foreground text-center leading-tight truncate">
          {course?.name ?? "Unknown"}
        </p>
        <p className="text-[10px] text-muted-foreground text-center font-mono mt-0.5">
          {entry.startTime}–{entry.endTime}
        </p>
        {isAdmin && (
          <button
            className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive/10 border border-destructive/20 items-center justify-center hidden group-hover:flex hover:bg-destructive hover:text-destructive-foreground transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            aria-label="Delete slot"
            type="button"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        )}
      </button>
    </td>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function TimetablePage() {
  const {
    selectedProgramId,
    selectedSectionId,
    setSelectedProgramId,
    setSelectedSectionId,
  } = useAppStore();

  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [] } = useSections(selectedProgramId);
  const { data: courses = [] } = useCourses();
  const { data: entries = [], isLoading: entriesLoading } = useTimetableEntries(
    selectedProgramId,
    selectedSectionId,
  );
  const addEntry = useAddTimetableEntry();

  const [viewMode, setViewMode] = useState<ViewMode>("weekly");
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedPeriod, setSelectedPeriod] = useState(1);
  const [mobileDay, setMobileDay] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDay, setModalDay] = useState(1);
  const [modalPeriod, setModalPeriod] = useState(1);
  const [modalEntry, setModalEntry] = useState<TimetableEntry | null>(null);
  // Local deleted entries to simulate delete until backend supports it
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(
    () => new Set(),
  );

  const courseMap = useMemo(
    () => new Map(courses.map((c) => [c.id.toString(), c])),
    [courses],
  );

  const activeEntries = useMemo(
    () =>
      entries.filter(
        (e) =>
          !localDeleted.has(`${e.dayOfWeek}-${e.lectureNumber}-${e.courseId}`),
      ),
    [entries, localDeleted],
  );

  function getEntry(day: number, period: number) {
    return activeEntries.find(
      (e) => Number(e.dayOfWeek) === day && Number(e.lectureNumber) === period,
    );
  }

  function openModal(day: number, period: number) {
    setModalDay(day);
    setModalPeriod(period);
    setModalEntry(getEntry(day, period) ?? null);
    setModalOpen(true);
  }

  function handleSave(entry: TimetableEntry) {
    addEntry.mutate(entry, {
      onSuccess: () => setModalOpen(false),
      onError: () => setModalOpen(false),
    });
  }

  function handleDelete() {
    if (!modalEntry) return;
    const key = `${modalEntry.dayOfWeek}-${modalEntry.lectureNumber}-${modalEntry.courseId}`;
    setLocalDeleted((prev) => new Set(prev).add(key));
    setModalOpen(false);
  }

  function handleCellDelete(entry: TimetableEntry) {
    const key = `${entry.dayOfWeek}-${entry.lectureNumber}-${entry.courseId}`;
    setLocalDeleted((prev) => new Set(prev).add(key));
  }

  const { isAdmin } = useAuth();

  // ── Period label row component ──────────────────────────────────────────────
  function PeriodLabel({ period }: { period: number }) {
    const t = DEFAULT_TIMES[period];
    return (
      <td className="border border-border px-2 py-2 bg-muted/30 w-24 shrink-0">
        <div className="flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-foreground">
            P{period}
          </span>
          {t && (
            <span className="text-[10px] text-muted-foreground font-mono leading-tight">
              {t.start}–{t.end}
            </span>
          )}
        </div>
      </td>
    );
  }

  return (
    <Layout title="Timetable" subtitle="Class schedule and period allocation">
      <div className="space-y-4" data-ocid="timetable.page">
        {/* Filters + View Mode */}
        <Card className="border-border shadow-subtle">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
              <div className="grid grid-cols-2 gap-3 flex-1">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Program
                  </Label>
                  {programsLoading ? (
                    <Skeleton className="h-9 w-full" />
                  ) : (
                    <Select
                      value={selectedProgramId?.toString() ?? ""}
                      onValueChange={(v) => setSelectedProgramId(BigInt(v))}
                    >
                      <SelectTrigger
                        className="h-9"
                        data-ocid="timetable.program_select"
                      >
                        <SelectValue placeholder="All programs" />
                      </SelectTrigger>
                      <SelectContent>
                        {programs.map((p) => (
                          <SelectItem
                            key={p.id.toString()}
                            value={p.id.toString()}
                          >
                            {p.name} — Year {p.year.toString()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Section
                  </Label>
                  <Select
                    value={selectedSectionId?.toString() ?? ""}
                    onValueChange={(v) => setSelectedSectionId(BigInt(v))}
                    disabled={!selectedProgramId}
                  >
                    <SelectTrigger
                      className="h-9"
                      data-ocid="timetable.section_select"
                    >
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
                </div>
              </div>
              <Tabs
                value={viewMode}
                onValueChange={(v) => setViewMode(v as ViewMode)}
              >
                <TabsList className="h-9">
                  <TabsTrigger
                    value="weekly"
                    className="text-xs"
                    data-ocid="timetable.weekly_tab"
                  >
                    <Calendar className="h-3.5 w-3.5 mr-1.5" />
                    Weekly
                  </TabsTrigger>
                  <TabsTrigger
                    value="day"
                    className="text-xs"
                    data-ocid="timetable.day_tab"
                  >
                    <Clock className="h-3.5 w-3.5 mr-1.5" />
                    Day
                  </TabsTrigger>
                  <TabsTrigger
                    value="period"
                    className="text-xs"
                    data-ocid="timetable.period_tab"
                  >
                    <Edit2 className="h-3.5 w-3.5 mr-1.5" />
                    Period
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        {/* Day View Controls */}
        {viewMode === "day" && (
          <Card className="border-border shadow-subtle">
            <CardContent className="p-3">
              <div className="flex gap-1.5 flex-wrap">
                {WORK_DAYS.map((d) => (
                  <Button
                    key={d}
                    variant={selectedDay === d ? "default" : "outline"}
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => setSelectedDay(d)}
                    data-ocid={`timetable.day_picker.${d}`}
                  >
                    {DAYS_FULL[d]}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Period View Controls */}
        {viewMode === "period" && (
          <Card className="border-border shadow-subtle">
            <CardContent className="p-3">
              <div className="flex gap-1.5 flex-wrap">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                  <Button
                    key={p}
                    variant={selectedPeriod === p ? "default" : "outline"}
                    size="sm"
                    className="h-8 text-xs font-mono"
                    onClick={() => setSelectedPeriod(p)}
                    data-ocid={`timetable.period_picker.${p}`}
                  >
                    P{p}
                    {DEFAULT_TIMES[p] && (
                      <span className="ml-1 text-[10px] opacity-70">
                        {DEFAULT_TIMES[p].start}
                      </span>
                    )}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Timetable Grid */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-2 pt-4 px-5">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                {viewMode === "weekly" && "Weekly Schedule"}
                {viewMode === "day" && `${DAYS_FULL[selectedDay]} Schedule`}
                {viewMode === "period" && `Period ${selectedPeriod} — All Days`}
              </CardTitle>
              {isAdmin && selectedProgramId && selectedSectionId && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs gap-1"
                  onClick={() => openModal(selectedDay, 1)}
                  data-ocid="timetable.add_slot_button"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Slot
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0 pb-4">
            {entriesLoading ? (
              <div className="space-y-2 px-5 pt-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : (
              <>
                {/* Weekly View */}
                {viewMode === "weekly" && (
                  <>
                    {/* Mobile: day pill selector */}
                    <div className="flex gap-1 px-4 pt-3 pb-1 sm:hidden overflow-x-auto">
                      {WORK_DAYS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          className={cn(
                            "shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors border",
                            mobileDay === d
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card text-muted-foreground border-border hover:bg-muted",
                          )}
                          onClick={() => setMobileDay(d)}
                          data-ocid={`timetable.mobile_day.${d}`}
                        >
                          {DAYS_SHORT[d]}
                        </button>
                      ))}
                    </div>

                    {/* Desktop full grid */}
                    <div className="hidden sm:block overflow-x-auto px-1">
                      <table className="w-full text-sm border-collapse min-w-[580px]">
                        <thead>
                          <tr className="bg-muted/40">
                            <th className="border border-border px-2 py-2 text-left text-xs font-semibold text-muted-foreground w-24">
                              Period
                            </th>
                            {WORK_DAYS.map((day) => (
                              <th
                                key={day}
                                className="border border-border px-2 py-2 text-center text-xs font-semibold text-muted-foreground"
                              >
                                {DAYS_FULL[day]}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((period) => (
                            <tr key={period}>
                              <PeriodLabel period={period} />
                              {WORK_DAYS.map((day) => {
                                const entry = getEntry(day, period);
                                return (
                                  <GridCell
                                    key={day}
                                    entry={entry}
                                    course={
                                      entry
                                        ? courseMap.get(
                                            entry.courseId.toString(),
                                          )
                                        : undefined
                                    }
                                    onClick={() => openModal(day, period)}
                                    onDelete={() =>
                                      entry && handleCellDelete(entry)
                                    }
                                    isAdmin={isAdmin}
                                  />
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile single-day list */}
                    <div className="sm:hidden px-3 pt-1">
                      <div className="overflow-hidden rounded-lg border border-border">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((period) => {
                          const entry = getEntry(mobileDay, period);
                          const course = entry
                            ? courseMap.get(entry.courseId.toString())
                            : undefined;
                          const t = DEFAULT_TIMES[period];
                          return (
                            <div
                              key={period}
                              className={cn(
                                "flex items-center gap-3 border-b border-border last:border-b-0",
                                entry && !entry.isBreak
                                  ? "bg-card"
                                  : "bg-muted/10",
                              )}
                              data-ocid={`timetable.mobile_slot.${period}`}
                            >
                              <button
                                type="button"
                                className="flex flex-1 items-center gap-3 px-3 py-3 hover:bg-primary/5 transition-colors text-left"
                                onClick={() => openModal(mobileDay, period)}
                                aria-label={`Period ${period} slot`}
                              >
                                <div className="w-14 shrink-0 text-center">
                                  <span className="block text-xs font-bold font-mono text-primary">
                                    P{period}
                                  </span>
                                  {t && (
                                    <span className="text-[10px] text-muted-foreground font-mono">
                                      {t.start}
                                    </span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  {entry && !entry.isBreak ? (
                                    <>
                                      <p className="text-sm font-medium text-foreground truncate">
                                        {course?.name ?? "Unknown"}
                                      </p>
                                      <p className="text-xs text-muted-foreground font-mono">
                                        {course?.code} · {entry.startTime}–
                                        {entry.endTime}
                                      </p>
                                    </>
                                  ) : entry?.isBreak ? (
                                    <p className="text-sm text-muted-foreground">
                                      Break
                                    </p>
                                  ) : (
                                    <p className="text-sm text-muted-foreground/50">
                                      Free slot
                                    </p>
                                  )}
                                </div>
                              </button>
                              {entry && !entry.isBreak && (
                                <button
                                  type="button"
                                  className="mr-3 h-6 w-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                  onClick={() => handleCellDelete(entry)}
                                  aria-label="Delete slot"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Day View */}
                {viewMode === "day" && (
                  <div className="overflow-x-auto px-1 pt-2">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-muted/40">
                          <th className="border border-border px-2 py-2 text-left text-xs font-semibold text-muted-foreground w-24">
                            Period
                          </th>
                          <th className="border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground">
                            Course
                          </th>
                          <th className="border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden sm:table-cell">
                            Time
                          </th>
                          <th className="border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden md:table-cell">
                            Section
                          </th>
                          {isAdmin && (
                            <th className="border border-border px-2 py-2 w-10" />
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((period) => {
                          const entry = getEntry(selectedDay, period);
                          const course = entry
                            ? courseMap.get(entry.courseId.toString())
                            : undefined;
                          return (
                            <tr
                              key={period}
                              className="hover:bg-primary/5 transition-colors"
                              data-ocid={`timetable.day_row.${period}`}
                            >
                              <PeriodLabel period={period} />
                              <td className="border border-border px-3 py-2">
                                <button
                                  type="button"
                                  className="text-left w-full"
                                  onClick={() => openModal(selectedDay, period)}
                                  aria-label={`Period ${period} detail`}
                                >
                                  {entry && !entry.isBreak ? (
                                    <div>
                                      <Badge
                                        variant="secondary"
                                        className="text-xs mr-2 font-mono"
                                      >
                                        {course?.code}
                                      </Badge>
                                      <span className="text-sm font-medium text-foreground">
                                        {course?.name}
                                      </span>
                                    </div>
                                  ) : entry?.isBreak ? (
                                    <span className="text-sm text-muted-foreground">
                                      Break
                                    </span>
                                  ) : (
                                    <span className="text-sm text-muted-foreground/40 flex items-center gap-1">
                                      <Plus className="h-3 w-3" /> Add course
                                    </span>
                                  )}
                                </button>
                              </td>
                              <td className="border border-border px-3 py-2 text-xs text-muted-foreground font-mono hidden sm:table-cell">
                                {entry
                                  ? `${entry.startTime}–${entry.endTime}`
                                  : DEFAULT_TIMES[period]
                                    ? `${DEFAULT_TIMES[period].start}–${DEFAULT_TIMES[period].end}`
                                    : "—"}
                              </td>
                              <td className="border border-border px-3 py-2 text-xs text-muted-foreground hidden md:table-cell">
                                {selectedSectionId
                                  ? (sections.find(
                                      (s) => s.id === selectedSectionId,
                                    )?.name ?? "—")
                                  : "All sections"}
                              </td>
                              {isAdmin && (
                                <td className="border border-border px-2 py-2">
                                  {entry && !entry.isBreak && (
                                    <button
                                      type="button"
                                      className="h-6 w-6 rounded flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors mx-auto"
                                      onClick={() => handleCellDelete(entry)}
                                      aria-label="Delete slot"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Period View */}
                {viewMode === "period" && (
                  <div className="overflow-x-auto px-1 pt-2">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-muted/40">
                          {WORK_DAYS.map((day) => (
                            <th
                              key={day}
                              className="border border-border px-3 py-2 text-center text-xs font-semibold text-muted-foreground"
                            >
                              {DAYS_FULL[day]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {WORK_DAYS.map((day) => {
                            const entry = getEntry(day, selectedPeriod);
                            const course = entry
                              ? courseMap.get(entry.courseId.toString())
                              : undefined;
                            return (
                              <td
                                key={day}
                                className="border border-border p-0 text-center"
                                data-ocid={`timetable.period_cell.${day}`}
                              >
                                <button
                                  type="button"
                                  className="w-full px-2 py-3 hover:bg-primary/5 transition-colors"
                                  onClick={() => openModal(day, selectedPeriod)}
                                  aria-label={`${DAYS_FULL[day]} period ${selectedPeriod}`}
                                >
                                  {entry && !entry.isBreak ? (
                                    <div>
                                      <Badge
                                        variant="secondary"
                                        className="text-xs mb-1 font-mono"
                                      >
                                        {course?.code}
                                      </Badge>
                                      <p className="text-xs font-medium text-foreground truncate">
                                        {course?.name}
                                      </p>
                                      <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                                        {entry.startTime}–{entry.endTime}
                                      </p>
                                    </div>
                                  ) : entry?.isBreak ? (
                                    <span className="text-xs text-muted-foreground">
                                      Break
                                    </span>
                                  ) : (
                                    <div className="flex flex-col items-center gap-1 py-2 opacity-40 hover:opacity-100 transition-opacity">
                                      <Plus className="h-4 w-4 text-primary" />
                                      <span className="text-xs text-muted-foreground">
                                        Add
                                      </span>
                                    </div>
                                  )}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Empty state */}
                {activeEntries.length === 0 && !entriesLoading && (
                  <div
                    data-ocid="timetable.empty_state"
                    className="flex flex-col items-center gap-3 py-10 text-center px-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                      <Calendar className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        No timetable entries
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {!selectedProgramId
                          ? "Select a program and section, then click any cell to add a slot"
                          : "Click any cell in the grid to add a class slot"}
                      </p>
                    </div>
                    {selectedProgramId && selectedSectionId && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs gap-1 mt-1"
                        onClick={() => openModal(1, 1)}
                        data-ocid="timetable.empty_add_button"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add First Slot
                      </Button>
                    )}
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="flex items-center gap-4 px-1 pb-1">
          <span className="text-xs text-muted-foreground font-medium">
            Legend:
          </span>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-5 rounded-sm bg-secondary border border-border" />
            <span className="text-xs text-muted-foreground">Assigned</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-5 rounded-sm bg-muted/20 border border-border" />
            <span className="text-xs text-muted-foreground">Break</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-5 rounded-sm border border-dashed border-border" />
            <span className="text-xs text-muted-foreground">
              Free (click to add)
            </span>
          </div>
        </div>
      </div>

      {/* Slot Modal */}
      <SlotModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        day={modalDay}
        period={modalPeriod}
        existingEntry={modalEntry}
        courses={courses}
        programId={selectedProgramId}
        sectionId={selectedSectionId}
        onSave={handleSave}
        onDelete={modalEntry ? handleDelete : undefined}
        isSaving={addEntry.isPending}
      />
    </Layout>
  );
}
