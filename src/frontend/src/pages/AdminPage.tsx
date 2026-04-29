import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  Layers,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import {
  useAddCourse,
  useAddProgram,
  useAddSection,
  useAddStudent,
  useCourses,
  usePrograms,
  useSections,
  useStudents,
} from "../hooks/use-backend";
import { useAppStore } from "../store";

// ─── Add Program Dialog ───────────────────────────────────────────────────────

function AddProgramDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", year: "1", department: "" });
  const addProgram = useAddProgram();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await addProgram.mutateAsync({
      name: form.name,
      year: BigInt(form.year),
      department: form.department,
    });
    if (result.__kind__ === "ok") {
      toast.success("Program added successfully");
      setOpen(false);
      setForm({ name: "", year: "1", department: "" });
    } else {
      toast.error(`Failed: ${result.err}`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="gap-1.5 h-8 text-xs"
          data-ocid="admin.add_program_button"
        >
          <Plus className="h-3.5 w-3.5" /> Add Program
        </Button>
      </DialogTrigger>
      <DialogContent data-ocid="admin.add_program_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Add New Program</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Program Name *
            </Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Bachelor of Computer Science"
              data-ocid="admin.program_name_input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Year</Label>
              <Input
                type="number"
                min="1"
                max="6"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                data-ocid="admin.program_year_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Department *
              </Label>
              <Input
                required
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                placeholder="Computer Science"
                data-ocid="admin.program_department_input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              data-ocid="admin.add_program_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={addProgram.isPending}
              data-ocid="admin.add_program_submit_button"
            >
              {addProgram.isPending ? "Adding..." : "Add Program"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Section Dialog ───────────────────────────────────────────────────────

function AddSectionDialog({
  programs,
}: { programs: Array<{ id: bigint; name: string }> }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ programId: "", name: "" });
  const addSection = useAddSection();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.programId) return;
    const result = await addSection.mutateAsync({
      programId: BigInt(form.programId),
      name: form.name,
    });
    if (result.__kind__ === "ok") {
      toast.success("Section added successfully");
      setOpen(false);
      setForm({ programId: "", name: "" });
    } else {
      toast.error(`Failed: ${result.err}`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="gap-1.5 h-8 text-xs"
          data-ocid="admin.add_section_button"
        >
          <Plus className="h-3.5 w-3.5" /> Add Section
        </Button>
      </DialogTrigger>
      <DialogContent data-ocid="admin.add_section_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Add New Section</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Program *</Label>
            <Select
              value={form.programId}
              onValueChange={(v) => setForm({ ...form, programId: v })}
            >
              <SelectTrigger data-ocid="admin.section_program_select">
                <SelectValue placeholder="Select program..." />
              </SelectTrigger>
              <SelectContent>
                {programs.map((p) => (
                  <SelectItem key={p.id.toString()} value={p.id.toString()}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Section Name *
            </Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Section A, Group 1"
              data-ocid="admin.section_name_input"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              data-ocid="admin.add_section_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={addSection.isPending || !form.programId}
              data-ocid="admin.add_section_submit_button"
            >
              {addSection.isPending ? "Adding..." : "Add Section"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Course Dialog ────────────────────────────────────────────────────────

function AddCourseDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", creditHours: "3" });
  const addCourse = useAddCourse();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await addCourse.mutateAsync({
      name: form.name,
      code: form.code,
      creditHours: BigInt(form.creditHours),
    });
    if (result.__kind__ === "ok") {
      toast.success("Course added successfully");
      setOpen(false);
      setForm({ name: "", code: "", creditHours: "3" });
    } else {
      toast.error(`Failed: ${result.err}`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="gap-1.5 h-8 text-xs"
          data-ocid="admin.add_course_button"
        >
          <Plus className="h-3.5 w-3.5" /> Add Course
        </Button>
      </DialogTrigger>
      <DialogContent data-ocid="admin.add_course_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Add New Course</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Course Name *
            </Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Data Structures & Algorithms"
              data-ocid="admin.course_name_input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Course Code *
              </Label>
              <Input
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="CS301"
                data-ocid="admin.course_code_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Credit Hours
              </Label>
              <Input
                type="number"
                min="1"
                max="6"
                value={form.creditHours}
                onChange={(e) =>
                  setForm({ ...form, creditHours: e.target.value })
                }
                data-ocid="admin.course_credits_input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              data-ocid="admin.add_course_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={addCourse.isPending}
              data-ocid="admin.add_course_submit_button"
            >
              {addCourse.isPending ? "Adding..." : "Add Course"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Student Dialog ───────────────────────────────────────────────────────

function AddStudentDialog({
  programs,
}: { programs: Array<{ id: bigint; name: string }> }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    email: "",
    programId: "",
    sectionId: "",
  });
  const { data: sections = [] } = useSections(
    form.programId ? BigInt(form.programId) : null,
  );
  const addStudent = useAddStudent();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await addStudent.mutateAsync({
      name: form.name,
      rollNumber: form.rollNumber,
      programId: BigInt(form.programId),
      sectionId: BigInt(form.sectionId),
      email: form.email || null,
    });
    if (result.__kind__ === "ok") {
      toast.success("Student added successfully");
      setOpen(false);
      setForm({
        name: "",
        rollNumber: "",
        email: "",
        programId: "",
        sectionId: "",
      });
    } else {
      toast.error(`Failed: ${result.err}`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="gap-1.5 h-8 text-xs"
          data-ocid="admin.add_student_button"
        >
          <Plus className="h-3.5 w-3.5" /> Add Student
        </Button>
      </DialogTrigger>
      <DialogContent data-ocid="admin.add_student_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Add New Student</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Full Name *
              </Label>
              <Input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Student Name"
                data-ocid="admin.student_name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Roll Number *
              </Label>
              <Input
                required
                value={form.rollNumber}
                onChange={(e) =>
                  setForm({ ...form, rollNumber: e.target.value })
                }
                placeholder="CS-2024-001"
                data-ocid="admin.student_roll_input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Email (optional)
            </Label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@university.edu"
              data-ocid="admin.student_email_input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Program *</Label>
              <Select
                value={form.programId}
                onValueChange={(v) =>
                  setForm({ ...form, programId: v, sectionId: "" })
                }
              >
                <SelectTrigger data-ocid="admin.student_program_select">
                  <SelectValue placeholder="Program..." />
                </SelectTrigger>
                <SelectContent>
                  {programs.map((p) => (
                    <SelectItem key={p.id.toString()} value={p.id.toString()}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Section *</Label>
              <Select
                value={form.sectionId}
                onValueChange={(v) => setForm({ ...form, sectionId: v })}
                disabled={!form.programId}
              >
                <SelectTrigger data-ocid="admin.student_section_select">
                  <SelectValue placeholder="Section..." />
                </SelectTrigger>
                <SelectContent>
                  {sections.map((s) => (
                    <SelectItem key={s.id.toString()} value={s.id.toString()}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              data-ocid="admin.add_student_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={
                addStudent.isPending || !form.programId || !form.sectionId
              }
              data-ocid="admin.add_student_submit_button"
            >
              {addStudent.isPending ? "Adding..." : "Add Student"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Students Tab Content ─────────────────────────────────────────────────────

function StudentsTab({
  programs,
}: { programs: Array<{ id: bigint; name: string }> }) {
  const [filterProgramId, setFilterProgramId] = useState<bigint | null>(null);
  const [filterSectionId, setFilterSectionId] = useState<bigint | null>(null);
  const [search, setSearch] = useState("");
  const { data: sections = [] } = useSections(filterProgramId);
  const { data: students = [], isLoading } = useStudents(
    filterProgramId,
    filterSectionId,
  );

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Card className="border-border shadow-subtle">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="font-display text-sm">Students</CardTitle>
          <AddStudentDialog programs={programs} />
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {/* Filters */}
        <div className="grid grid-cols-2 gap-2">
          <Select
            value={filterProgramId?.toString() ?? ""}
            onValueChange={(v) => {
              setFilterProgramId(BigInt(v));
              setFilterSectionId(null);
            }}
          >
            <SelectTrigger
              className="h-8 text-xs"
              data-ocid="admin.students_program_filter"
            >
              <SelectValue placeholder="Filter by program..." />
            </SelectTrigger>
            <SelectContent>
              {programs.map((p) => (
                <SelectItem key={p.id.toString()} value={p.id.toString()}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filterSectionId?.toString() ?? ""}
            onValueChange={(v) => setFilterSectionId(BigInt(v))}
            disabled={!filterProgramId}
          >
            <SelectTrigger
              className="h-8 text-xs"
              data-ocid="admin.students_section_filter"
            >
              <SelectValue placeholder="Filter by section..." />
            </SelectTrigger>
            <SelectContent>
              {sections.map((s) => (
                <SelectItem key={s.id.toString()} value={s.id.toString()}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-xs"
            data-ocid="admin.students_search_input"
          />
        </div>

        {/* List */}
        {!filterProgramId || !filterSectionId ? (
          <div
            data-ocid="admin.students.empty_state"
            className="py-8 text-center"
          >
            <Users className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Select a program and section to view students
            </p>
          </div>
        ) : isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-md" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="admin.students.no_results"
            className="py-6 text-center"
          >
            <p className="text-sm text-muted-foreground">No students found</p>
          </div>
        ) : (
          <div className="space-y-1.5" data-ocid="admin.students.list">
            {filtered.map((s, idx) => (
              <div
                key={s.id.toString()}
                data-ocid={`admin.students.item.${idx + 1}`}
                className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold font-display shrink-0">
                  {s.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {s.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {s.rollNumber}
                  </p>
                </div>
                {s.email && (
                  <p className="text-xs text-muted-foreground hidden sm:block truncate max-w-[160px]">
                    {s.email}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Main AdminPage ───────────────────────────────────────────────────────────

export default function AdminPage() {
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { selectedProgramId, setSelectedProgramId } = useAppStore();
  const { data: sections = [] } = useSections(selectedProgramId);

  return (
    <Layout
      title="Admin Panel"
      subtitle="Manage programs, sections, courses, and students"
      actions={
        <Link to="/admin/settings">
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs gap-1.5"
            data-ocid="admin.settings_link"
          >
            <Settings className="h-3.5 w-3.5" />
            Settings
          </Button>
        </Link>
      }
    >
      <div className="space-y-5" data-ocid="admin.page">
        <Tabs defaultValue="programs">
          <TabsList className="h-9 flex-wrap">
            <TabsTrigger
              value="programs"
              className="text-xs gap-1.5"
              data-ocid="admin.programs_tab"
            >
              <GraduationCap className="h-3.5 w-3.5" /> Programs
            </TabsTrigger>
            <TabsTrigger
              value="sections"
              className="text-xs gap-1.5"
              data-ocid="admin.sections_tab"
            >
              <Layers className="h-3.5 w-3.5" /> Sections
            </TabsTrigger>
            <TabsTrigger
              value="courses"
              className="text-xs gap-1.5"
              data-ocid="admin.courses_tab"
            >
              <BookOpen className="h-3.5 w-3.5" /> Courses
            </TabsTrigger>
            <TabsTrigger
              value="students"
              className="text-xs gap-1.5"
              data-ocid="admin.students_tab"
            >
              <Users className="h-3.5 w-3.5" /> Students
            </TabsTrigger>
          </TabsList>

          {/* Programs Tab */}
          <TabsContent value="programs" className="mt-4">
            <Card className="border-border shadow-subtle">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-sm">
                    Programs ({programs.length})
                  </CardTitle>
                  <AddProgramDialog />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {programsLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-14 w-full rounded-md" />
                    ))}
                  </div>
                ) : programs.length === 0 ? (
                  <div
                    data-ocid="admin.programs.empty_state"
                    className="py-8 text-center"
                  >
                    <GraduationCap className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No programs yet. Add your first program.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2" data-ocid="admin.programs.list">
                    {programs.map((p, idx) => (
                      <div
                        key={p.id.toString()}
                        data-ocid={`admin.programs.item.${idx + 1}`}
                        className="flex items-center justify-between rounded-md border border-border px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {p.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Year {p.year.toString()} · {p.department}
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="text-xs font-mono"
                        >
                          #{p.id.toString()}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sections Tab */}
          <TabsContent value="sections" className="mt-4">
            <Card className="border-border shadow-subtle">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-sm">
                    Sections
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Select
                      value={selectedProgramId?.toString() ?? ""}
                      onValueChange={(v) => setSelectedProgramId(BigInt(v))}
                    >
                      <SelectTrigger
                        className="h-8 text-xs w-40"
                        data-ocid="admin.sections_program_filter"
                      >
                        <SelectValue placeholder="Filter by program" />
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
                    <AddSectionDialog programs={programs} />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {!selectedProgramId ? (
                  <div
                    data-ocid="admin.sections.empty_state"
                    className="py-8 text-center"
                  >
                    <p className="text-sm text-muted-foreground">
                      Select a program to view its sections
                    </p>
                  </div>
                ) : sections.length === 0 ? (
                  <div
                    data-ocid="admin.sections.no_sections"
                    className="py-6 text-center"
                  >
                    <p className="text-sm text-muted-foreground">
                      No sections for this program yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2" data-ocid="admin.sections.list">
                    {sections.map((s, idx) => (
                      <div
                        key={s.id.toString()}
                        data-ocid={`admin.sections.item.${idx + 1}`}
                        className="flex items-center justify-between rounded-md border border-border px-4 py-3"
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-secondary-foreground text-xs font-bold font-display">
                            {s.name.slice(0, 1).toUpperCase()}
                          </div>
                          <p className="text-sm font-medium text-foreground">
                            {s.name}
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="text-xs font-mono"
                        >
                          #{s.id.toString()}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="mt-4">
            <Card className="border-border shadow-subtle">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-sm">
                    Courses ({courses.length})
                  </CardTitle>
                  <AddCourseDialog />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {coursesLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-14 w-full rounded-md" />
                    ))}
                  </div>
                ) : courses.length === 0 ? (
                  <div
                    data-ocid="admin.courses.empty_state"
                    className="py-8 text-center"
                  >
                    <BookOpen className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No courses yet. Add your first course.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2" data-ocid="admin.courses.list">
                    {courses.map((c, idx) => (
                      <div
                        key={c.id.toString()}
                        data-ocid={`admin.courses.item.${idx + 1}`}
                        className="flex items-center justify-between rounded-md border border-border px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <Badge
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {c.code}
                          </Badge>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {c.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {c.creditHours.toString()} credit hours
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="mt-4">
            <StudentsTab programs={programs} />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
