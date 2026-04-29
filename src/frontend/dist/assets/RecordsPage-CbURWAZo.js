import { r as reactExports, j as jsxRuntimeExports, S as Skeleton, L as Link } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, b as CardHeader, d as CardTitle, a as CardContent, B as Button } from "./graduation-cap-nfkr07iq.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DG3su06v.js";
import { u as useAppStore, L as Layout, a as ChevronRight } from "./Layout-CQeavRj2.js";
import { a as usePrograms, d as useSections, b as useCourses, h as useStudents, B as BookOpen, j as useStudentAttendanceSummary } from "./use-backend-BrkdvG-h.js";
import { U as Users } from "./users-B57SjScM.js";
import { S as Search } from "./search-DwBuIH7O.js";
import { T as TriangleAlert } from "./triangle-alert-g3otqbCD.js";
import { P as Printer } from "./printer-HxY7Xarz.js";
import "./index-BU_zscOs.js";
import "./check-CratGrIk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
const DEFAULT_THRESHOLD = 75;
function StudentRow({
  student,
  courseId,
  threshold,
  index
}) {
  const { data: summary } = useStudentAttendanceSummary(student.id, courseId);
  const pct = (summary == null ? void 0 : summary.percentage) ?? null;
  const isBelow = pct !== null && pct < threshold;
  const isAtRisk = pct !== null && pct < threshold + 10 && pct >= threshold;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/records/$studentId",
      params: { studentId: student.id.toString() },
      "data-ocid": `records.student.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `grid grid-cols-[2rem_1fr_repeat(6,_minmax(0,1fr))_4rem_3.5rem] gap-2 items-center px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-smooth text-sm cursor-pointer
          ${isBelow ? "bg-red-50/60 hover:bg-red-50/80" : isAtRisk ? "bg-amber-50/40 hover:bg-amber-50/60" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: index }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold font-display shrink-0", children: student.name.slice(0, 2).toUpperCase() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate text-xs", children: student.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono", children: student.rollNumber })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-emerald-700 font-medium", children: summary ? summary.present.toString() : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-red-600 font-medium", children: summary ? summary.absent.toString() : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-amber-600 font-medium", children: summary ? summary.late.toString() : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-blue-600 font-medium", children: summary ? summary.leave.toString() : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-orange-600 font-medium", children: summary ? summary.short.toString() : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-muted-foreground", children: summary ? summary.total.toString() : "—" }),
            pct !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `text-center text-xs font-bold font-mono ${pct >= threshold ? "text-emerald-700" : pct >= threshold - 10 ? "text-amber-600" : "text-red-600"}`,
                children: [
                  pct.toFixed(0),
                  "%"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs text-muted-foreground", children: "—" }),
            isBelow ? /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 text-red-500 mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 text-muted-foreground mx-auto" })
          ]
        }
      )
    }
  );
}
function RecordsPage() {
  const {
    selectedProgramId,
    selectedSectionId,
    selectedCourseId,
    setSelectedProgramId,
    setSelectedSectionId,
    setSelectedCourseId
  } = useAppStore();
  const [search, setSearch] = reactExports.useState("");
  const [threshold] = reactExports.useState(DEFAULT_THRESHOLD);
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [], isLoading: sectionsLoading } = useSections(selectedProgramId);
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: students = [], isLoading: studentsLoading } = useStudents(
    selectedProgramId,
    selectedSectionId
  );
  const filteredStudents = students.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );
  const selectedProgram = programs.find((p) => p.id === selectedProgramId);
  const selectedSection = sections.find((s) => s.id === selectedSectionId);
  const selectedCourse = courses.find((c) => c.id === selectedCourseId);
  function handlePrint() {
    window.print();
  }
  const hasFilters = !!selectedProgramId && !!selectedSectionId;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Attendance Records",
      subtitle: "Browse student records, history, and attendance summaries",
      actions: hasFilters ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "outline",
          className: "h-8 gap-1.5 text-xs",
          onClick: handlePrint,
          "data-ocid": "records.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Print" })
          ]
        }
      ) : void 0,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "records.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xs uppercase tracking-wide text-muted-foreground", children: "Smart Filters" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Program" }),
              programsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedProgramId == null ? void 0 : selectedProgramId.toString()) ?? "",
                  onValueChange: (v) => setSelectedProgramId(BigInt(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "records.program_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All programs" }) }),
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
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Section" }),
              sectionsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedSectionId == null ? void 0 : selectedSectionId.toString()) ?? "",
                  onValueChange: (v) => setSelectedSectionId(BigInt(v)),
                  disabled: !selectedProgramId,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "records.section_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectValue,
                      {
                        placeholder: selectedProgramId ? "Select section" : "Select program first"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: s.id.toString(),
                        children: s.name
                      },
                      s.id.toString()
                    )) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Course (for attendance %)" }),
              coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedCourseId == null ? void 0 : selectedCourseId.toString()) ?? "",
                  onValueChange: (v) => setSelectedCourseId(BigInt(v)),
                  disabled: !selectedProgramId,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "records.course_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select course" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      SelectItem,
                      {
                        value: c.id.toString(),
                        children: [
                          "[",
                          c.code,
                          "] ",
                          c.name
                        ]
                      },
                      c.id.toString()
                    )) })
                  ]
                }
              )
            ] })
          ] }) })
        ] }),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-3 gap-3",
            "data-ocid": "records.summary_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: filteredStudents.length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Students" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-emerald-600" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: (selectedCourse == null ? void 0 : selectedCourse.code) ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Active Course" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-4 w-4 text-amber-600" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-2xl font-bold text-foreground", children: [
                    threshold,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Min. Threshold" })
                ] })
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "text",
              placeholder: "Search by student name or roll number...",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9",
              "data-ocid": "records.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-subtle",
            "data-ocid": "records.students.list",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0 px-4 pt-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }),
                  hasFilters ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    (selectedProgram == null ? void 0 : selectedProgram.name) ?? "Program",
                    " —",
                    " ",
                    (selectedSection == null ? void 0 : selectedSection.name) ?? "Section"
                  ] }) : "Students",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono", children: filteredStudents.length })
                ] }),
                hasFilters && selectedCourseId && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs font-mono", children: selectedCourse == null ? void 0 : selectedCourse.code })
              ] }) }),
              hasFilters && filteredStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[2rem_1fr_repeat(6,_minmax(0,1fr))_4rem_3.5rem] gap-2 items-center px-4 py-2 bg-muted/40 text-[10px] uppercase tracking-wide font-medium text-muted-foreground border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "#" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Student" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "P" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "A" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "L" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Lv" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Sh" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Tot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "!" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 px-0 pb-0", children: !hasFilters ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "records.empty_state",
                  className: "flex flex-col items-center gap-3 py-12 text-center px-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-7 w-7 text-muted-foreground/50" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Select a program and section" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Use the filters above to view student records" })
                    ] })
                  ]
                }
              ) : studentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded" }) }, i)) }) : filteredStudents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "data-ocid": "records.students.empty_state",
                  className: "py-10 text-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No students found" })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: filteredStudents.map((student, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                StudentRow,
                {
                  student,
                  courseId: selectedCourseId,
                  threshold,
                  index: idx + 1
                },
                student.id.toString()
              )) }) }),
              hasFilters && filteredStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2.5 bg-muted/20 border-t border-border flex items-center gap-4 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-medium", children: "Legend:" }),
                [
                  { label: "P = Present", color: "text-emerald-700" },
                  { label: "A = Absent", color: "text-red-600" },
                  { label: "L = Late", color: "text-amber-600" },
                  { label: "Lv = Leave", color: "text-blue-600" },
                  { label: "Sh = Short", color: "text-orange-600" }
                ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-[10px] font-medium ${l.color}`,
                    children: l.label
                  },
                  l.label
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-[10px] text-red-500 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
                  "Below ",
                  threshold,
                  "% threshold"
                ] })
              ] })
            ]
          }
        )
      ] })
    }
  );
}
export {
  RecordsPage as default
};
