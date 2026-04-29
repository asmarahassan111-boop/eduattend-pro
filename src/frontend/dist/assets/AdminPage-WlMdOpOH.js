import { j as jsxRuntimeExports, S as Skeleton, L as Link, r as reactExports } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { G as GraduationCap, C as Card, b as CardHeader, d as CardTitle, a as CardContent, B as Button } from "./graduation-cap-nfkr07iq.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, f as TabsContent, D as Dialog, g as DialogTrigger, P as Plus, c as DialogContent, d as DialogHeader, e as DialogTitle } from "./tabs-DlyUwJaI.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DG3su06v.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { u as useAppStore, L as Layout, S as Settings } from "./Layout-CQeavRj2.js";
import { a as usePrograms, b as useCourses, d as useSections, B as BookOpen, n as useAddProgram, o as useAddSection, p as useAddCourse, h as useStudents, q as useAddStudent } from "./use-backend-BrkdvG-h.js";
import { L as Layers } from "./layers-BMEO8xof.js";
import { U as Users } from "./users-B57SjScM.js";
import { S as Search } from "./search-DwBuIH7O.js";
import "./index-BU_zscOs.js";
import "./check-CratGrIk.js";
function AddProgramDialog() {
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({ name: "", year: "1", department: "" });
  const addProgram = useAddProgram();
  async function handleSubmit(e) {
    e.preventDefault();
    const result = await addProgram.mutateAsync({
      name: form.name,
      year: BigInt(form.year),
      department: form.department
    });
    if (result.__kind__ === "ok") {
      ue.success("Program added successfully");
      setOpen(false);
      setForm({ name: "", year: "1", department: "" });
    } else {
      ue.error(`Failed: ${result.err}`);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        className: "gap-1.5 h-8 text-xs",
        "data-ocid": "admin.add_program_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
          " Add Program"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "admin.add_program_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Program" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Program Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              required: true,
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "e.g. Bachelor of Computer Science",
              "data-ocid": "admin.program_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Year" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "1",
                max: "6",
                value: form.year,
                onChange: (e) => setForm({ ...form, year: e.target.value }),
                "data-ocid": "admin.program_year_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Department *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: true,
                value: form.department,
                onChange: (e) => setForm({ ...form, department: e.target.value }),
                placeholder: "Computer Science",
                "data-ocid": "admin.program_department_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => setOpen(false),
              "data-ocid": "admin.add_program_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: addProgram.isPending,
              "data-ocid": "admin.add_program_submit_button",
              children: addProgram.isPending ? "Adding..." : "Add Program"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function AddSectionDialog({
  programs
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({ programId: "", name: "" });
  const addSection = useAddSection();
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.programId) return;
    const result = await addSection.mutateAsync({
      programId: BigInt(form.programId),
      name: form.name
    });
    if (result.__kind__ === "ok") {
      ue.success("Section added successfully");
      setOpen(false);
      setForm({ programId: "", name: "" });
    } else {
      ue.error(`Failed: ${result.err}`);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        className: "gap-1.5 h-8 text-xs",
        "data-ocid": "admin.add_section_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
          " Add Section"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "admin.add_section_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Section" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Program *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.programId,
              onValueChange: (v) => setForm({ ...form, programId: v }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.section_program_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select program..." }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id.toString(), children: p.name }, p.id.toString())) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Section Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              required: true,
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "e.g. Section A, Group 1",
              "data-ocid": "admin.section_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => setOpen(false),
              "data-ocid": "admin.add_section_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: addSection.isPending || !form.programId,
              "data-ocid": "admin.add_section_submit_button",
              children: addSection.isPending ? "Adding..." : "Add Section"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function AddCourseDialog() {
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({ name: "", code: "", creditHours: "3" });
  const addCourse = useAddCourse();
  async function handleSubmit(e) {
    e.preventDefault();
    const result = await addCourse.mutateAsync({
      name: form.name,
      code: form.code,
      creditHours: BigInt(form.creditHours)
    });
    if (result.__kind__ === "ok") {
      ue.success("Course added successfully");
      setOpen(false);
      setForm({ name: "", code: "", creditHours: "3" });
    } else {
      ue.error(`Failed: ${result.err}`);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        className: "gap-1.5 h-8 text-xs",
        "data-ocid": "admin.add_course_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
          " Add Course"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "admin.add_course_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Course" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Course Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              required: true,
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "e.g. Data Structures & Algorithms",
              "data-ocid": "admin.course_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Course Code *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: true,
                value: form.code,
                onChange: (e) => setForm({ ...form, code: e.target.value }),
                placeholder: "CS301",
                "data-ocid": "admin.course_code_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Credit Hours" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "1",
                max: "6",
                value: form.creditHours,
                onChange: (e) => setForm({ ...form, creditHours: e.target.value }),
                "data-ocid": "admin.course_credits_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => setOpen(false),
              "data-ocid": "admin.add_course_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: addCourse.isPending,
              "data-ocid": "admin.add_course_submit_button",
              children: addCourse.isPending ? "Adding..." : "Add Course"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function AddStudentDialog({
  programs
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    rollNumber: "",
    email: "",
    programId: "",
    sectionId: ""
  });
  const { data: sections = [] } = useSections(
    form.programId ? BigInt(form.programId) : null
  );
  const addStudent = useAddStudent();
  async function handleSubmit(e) {
    e.preventDefault();
    const result = await addStudent.mutateAsync({
      name: form.name,
      rollNumber: form.rollNumber,
      programId: BigInt(form.programId),
      sectionId: BigInt(form.sectionId),
      email: form.email || null
    });
    if (result.__kind__ === "ok") {
      ue.success("Student added successfully");
      setOpen(false);
      setForm({
        name: "",
        rollNumber: "",
        email: "",
        programId: "",
        sectionId: ""
      });
    } else {
      ue.error(`Failed: ${result.err}`);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        className: "gap-1.5 h-8 text-xs",
        "data-ocid": "admin.add_student_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
          " Add Student"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "admin.add_student_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Student" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Full Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: true,
                value: form.name,
                onChange: (e) => setForm({ ...form, name: e.target.value }),
                placeholder: "Student Name",
                "data-ocid": "admin.student_name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Roll Number *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: true,
                value: form.rollNumber,
                onChange: (e) => setForm({ ...form, rollNumber: e.target.value }),
                placeholder: "CS-2024-001",
                "data-ocid": "admin.student_roll_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Email (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "email",
              value: form.email,
              onChange: (e) => setForm({ ...form, email: e.target.value }),
              placeholder: "student@university.edu",
              "data-ocid": "admin.student_email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Program *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.programId,
                onValueChange: (v) => setForm({ ...form, programId: v, sectionId: "" }),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.student_program_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Program..." }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id.toString(), children: p.name }, p.id.toString())) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Section *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.sectionId,
                onValueChange: (v) => setForm({ ...form, sectionId: v }),
                disabled: !form.programId,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.student_section_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Section..." }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.id.toString(), children: s.name }, s.id.toString())) })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => setOpen(false),
              "data-ocid": "admin.add_student_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: addStudent.isPending || !form.programId || !form.sectionId,
              "data-ocid": "admin.add_student_submit_button",
              children: addStudent.isPending ? "Adding..." : "Add Student"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function StudentsTab({
  programs
}) {
  const [filterProgramId, setFilterProgramId] = reactExports.useState(null);
  const [filterSectionId, setFilterSectionId] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const { data: sections = [] } = useSections(filterProgramId);
  const { data: students = [], isLoading } = useStudents(
    filterProgramId,
    filterSectionId
  );
  const filtered = students.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Students" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AddStudentDialog, { programs })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: (filterProgramId == null ? void 0 : filterProgramId.toString()) ?? "",
            onValueChange: (v) => {
              setFilterProgramId(BigInt(v));
              setFilterSectionId(null);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "h-8 text-xs",
                  "data-ocid": "admin.students_program_filter",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Filter by program..." })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id.toString(), children: p.name }, p.id.toString())) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: (filterSectionId == null ? void 0 : filterSectionId.toString()) ?? "",
            onValueChange: (v) => setFilterSectionId(BigInt(v)),
            disabled: !filterProgramId,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "h-8 text-xs",
                  "data-ocid": "admin.students_section_filter",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Filter by section..." })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.id.toString(), children: s.name }, s.id.toString())) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "text",
            placeholder: "Search students...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-8 h-8 text-xs",
            "data-ocid": "admin.students_search_input"
          }
        )
      ] }),
      !filterProgramId || !filterSectionId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "admin.students.empty_state",
          className: "py-8 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-8 w-8 text-muted-foreground/40 mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Select a program and section to view students" })
          ]
        }
      ) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-md" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "admin.students.no_results",
          className: "py-6 text-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No students found" })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", "data-ocid": "admin.students.list", children: filtered.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `admin.students.item.${idx + 1}`,
          className: "flex items-center gap-3 rounded-md border border-border px-3 py-2.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold font-display shrink-0", children: s.name.slice(0, 2).toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: s.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: s.rollNumber })
            ] }),
            s.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground hidden sm:block truncate max-w-[160px]", children: s.email })
          ]
        },
        s.id.toString()
      )) })
    ] })
  ] });
}
function AdminPage() {
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { selectedProgramId, setSelectedProgramId } = useAppStore();
  const { data: sections = [] } = useSections(selectedProgramId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Admin Panel",
      subtitle: "Manage programs, sections, courses, and students",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "h-8 text-xs gap-1.5",
          "data-ocid": "admin.settings_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-3.5 w-3.5" }),
            "Settings"
          ]
        }
      ) }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", "data-ocid": "admin.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "programs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "h-9 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "programs",
              className: "text-xs gap-1.5",
              "data-ocid": "admin.programs_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3.5 w-3.5" }),
                " Programs"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "sections",
              className: "text-xs gap-1.5",
              "data-ocid": "admin.sections_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-3.5 w-3.5" }),
                " Sections"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "courses",
              className: "text-xs gap-1.5",
              "data-ocid": "admin.courses_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5" }),
                " Courses"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "students",
              className: "text-xs gap-1.5",
              "data-ocid": "admin.students_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
                " Students"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "programs", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm", children: [
              "Programs (",
              programs.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AddProgramDialog, {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: programsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-md" }, i)) }) : programs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.programs.empty_state",
              className: "py-8 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-8 w-8 text-muted-foreground/40 mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No programs yet. Add your first program." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "admin.programs.list", children: programs.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `admin.programs.item.${idx + 1}`,
              className: "flex items-center justify-between rounded-md border border-border px-4 py-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: p.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Year ",
                    p.year.toString(),
                    " · ",
                    p.department
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-xs font-mono",
                    children: [
                      "#",
                      p.id.toString()
                    ]
                  }
                )
              ]
            },
            p.id.toString()
          )) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "sections", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Sections" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedProgramId == null ? void 0 : selectedProgramId.toString()) ?? "",
                  onValueChange: (v) => setSelectedProgramId(BigInt(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "h-8 text-xs w-40",
                        "data-ocid": "admin.sections_program_filter",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Filter by program" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: p.id.toString(),
                        children: p.name
                      },
                      p.id.toString()
                    )) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AddSectionDialog, { programs })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: !selectedProgramId ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "admin.sections.empty_state",
              className: "py-8 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Select a program to view its sections" })
            }
          ) : sections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "admin.sections.no_sections",
              className: "py-6 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No sections for this program yet." })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "admin.sections.list", children: sections.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `admin.sections.item.${idx + 1}`,
              className: "flex items-center justify-between rounded-md border border-border px-4 py-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-secondary-foreground text-xs font-bold font-display", children: s.name.slice(0, 1).toUpperCase() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: s.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-xs font-mono",
                    children: [
                      "#",
                      s.id.toString()
                    ]
                  }
                )
              ]
            },
            s.id.toString()
          )) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "courses", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm", children: [
              "Courses (",
              courses.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AddCourseDialog, {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-md" }, i)) }) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.courses.empty_state",
              className: "py-8 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 text-muted-foreground/40 mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No courses yet. Add your first course." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "admin.courses.list", children: courses.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": `admin.courses.item.${idx + 1}`,
              className: "flex items-center justify-between rounded-md border border-border px-4 py-3",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "font-mono text-xs",
                    children: c.code
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    c.creditHours.toString(),
                    " credit hours"
                  ] })
                ] })
              ] })
            },
            c.id.toString()
          )) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "students", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentsTab, { programs }) })
      ] }) })
    }
  );
}
export {
  AdminPage as default
};
