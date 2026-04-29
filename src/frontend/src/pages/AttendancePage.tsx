import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Filter,
  Play,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import {
  useAttendanceSession,
  useCourses,
  useCreateAttendanceSession,
  usePrograms,
  useSections,
} from "../hooks/use-backend";
import { useAppStore } from "../store";

function FilterSkeleton() {
  return <Skeleton className="h-10 w-full" />;
}

export default function AttendancePage() {
  const navigate = useNavigate();
  const {
    selectedProgramId,
    selectedSectionId,
    selectedCourseId,
    selectedDate,
    setSelectedProgramId,
    setSelectedSectionId,
    setSelectedCourseId,
    setSelectedDate,
  } = useAppStore();

  const [lectureNumber, setLectureNumber] = useState("1");

  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [], isLoading: sectionsLoading } =
    useSections(selectedProgramId);
  const { data: courses = [], isLoading: coursesLoading } = useCourses();

  const dateTimestamp = selectedDate
    ? BigInt(new Date(selectedDate).getTime())
    : null;

  const { data: existingSession, isLoading: sessionLoading } =
    useAttendanceSession(selectedCourseId, selectedSectionId, dateTimestamp);

  const createSession = useCreateAttendanceSession();

  const canProceed =
    selectedProgramId && selectedSectionId && selectedCourseId && selectedDate;

  const selectedProgram = programs.find((p) => p.id === selectedProgramId);
  const selectedSection = sections.find((s) => s.id === selectedSectionId);
  const selectedCourse = courses.find((c) => c.id === selectedCourseId);

  async function handleStartSession() {
    if (!canProceed || !dateTimestamp) return;

    if (existingSession) {
      navigate({ to: `/attendance/${existingSession.id.toString()}` });
      return;
    }

    const result = await createSession.mutateAsync({
      courseId: selectedCourseId!,
      programId: selectedProgramId!,
      sectionId: selectedSectionId!,
      date: dateTimestamp,
      lectureNumber: BigInt(lectureNumber),
    });

    if (result.__kind__ === "ok") {
      navigate({ to: `/attendance/${result.ok.toString()}` });
    } else {
      toast.error(`Failed to create session: ${result.err}`);
    }
  }

  return (
    <Layout
      title="Take Attendance"
      subtitle="Select class details to begin marking attendance"
    >
      <div className="max-w-2xl space-y-6" data-ocid="attendance.page">
        {/* Filter Card */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              Session Setup
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Date */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Date
              </Label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="attendance.date_input"
                />
              </div>
            </div>

            {/* Program */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Program / Class
              </Label>
              {programsLoading ? (
                <FilterSkeleton />
              ) : (
                <Select
                  value={selectedProgramId?.toString() ?? ""}
                  onValueChange={(v) => setSelectedProgramId(BigInt(v))}
                >
                  <SelectTrigger data-ocid="attendance.program_select">
                    <SelectValue placeholder="Select program..." />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((p) => (
                      <SelectItem key={p.id.toString()} value={p.id.toString()}>
                        {p.name} — Year {p.year.toString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Section */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Section / Group
              </Label>
              {sectionsLoading ? (
                <FilterSkeleton />
              ) : (
                <Select
                  value={selectedSectionId?.toString() ?? ""}
                  onValueChange={(v) => setSelectedSectionId(BigInt(v))}
                  disabled={!selectedProgramId}
                >
                  <SelectTrigger data-ocid="attendance.section_select">
                    <SelectValue
                      placeholder={
                        selectedProgramId
                          ? "Select section..."
                          : "Select program first"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {sections.map((s) => (
                      <SelectItem key={s.id.toString()} value={s.id.toString()}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Course */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Subject / Course
              </Label>
              {coursesLoading ? (
                <FilterSkeleton />
              ) : (
                <Select
                  value={selectedCourseId?.toString() ?? ""}
                  onValueChange={(v) => setSelectedCourseId(BigInt(v))}
                >
                  <SelectTrigger data-ocid="attendance.course_select">
                    <SelectValue placeholder="Select course..." />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.id.toString()} value={c.id.toString()}>
                        [{c.code}] {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Lecture Number */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Lecture / Period Number
              </Label>
              <Select value={lectureNumber} onValueChange={setLectureNumber}>
                <SelectTrigger data-ocid="attendance.lecture_number_select">
                  <SelectValue placeholder="Select lecture..." />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <SelectItem key={n} value={n.toString()}>
                      Lecture {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Class Metadata Preview */}
        {canProceed && (
          <Card
            className="border-primary/20 bg-primary/5 shadow-subtle"
            data-ocid="attendance.session_preview"
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <ClipboardCheck className="h-4 w-4 text-primary" />
                <span className="font-display text-sm font-semibold text-foreground">
                  Session Preview
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Program:</span>{" "}
                  <span className="font-medium text-foreground">
                    {selectedProgram?.name ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Section:</span>{" "}
                  <span className="font-medium text-foreground">
                    {selectedSection?.name ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Course:</span>{" "}
                  <span className="font-medium text-foreground">
                    {selectedCourse?.name ?? "—"}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Lecture:</span>{" "}
                  <span className="font-medium text-foreground">
                    #{lectureNumber}
                  </span>
                </div>
              </div>
              {!sessionLoading && existingSession && (
                <div className="mt-3 pt-3 border-t border-primary/20 flex items-center gap-2">
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs gap-1">
                    <Clock className="h-3 w-3" /> Session already exists
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Click to continue marking
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Action Button */}
        <Button
          className="w-full h-11 gap-2 font-display font-medium"
          disabled={!canProceed || createSession.isPending}
          onClick={handleStartSession}
          data-ocid="attendance.start_session_button"
        >
          {createSession.isPending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Starting Session...
            </>
          ) : existingSession ? (
            <>
              <Play className="h-4 w-4" />
              Continue Marking Attendance <ChevronRight className="h-4 w-4" />
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Start Attendance Session <ChevronRight className="h-4 w-4" />
            </>
          )}
        </Button>

        {!canProceed && (
          <p
            className="text-xs text-center text-muted-foreground"
            data-ocid="attendance.validation_hint"
          >
            Please select all fields above to continue
          </p>
        )}
      </div>
    </Layout>
  );
}
