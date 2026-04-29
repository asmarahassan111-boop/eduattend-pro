import { j as jsxRuntimeExports, c as cn, e as useParams, S as Skeleton, A as AttendanceStatus, L as Link } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, a as CardContent, b as CardHeader, d as CardTitle, B as Button } from "./graduation-cap-nfkr07iq.js";
import { u as useAppStore, L as Layout } from "./Layout-CQeavRj2.js";
import { b as useCourses, h as useStudents, a as usePrograms, d as useSections, j as useStudentAttendanceSummary, B as BookOpen } from "./use-backend-BrkdvG-h.js";
import { A as ATTENDANCE_STATUS_CONFIG, C as CircleCheck } from "./types-BZ-aM7BF.js";
import { C as ChartColumn } from "./chart-column-DfPgDGMf.js";
import { T as TriangleAlert } from "./triangle-alert-g3otqbCD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
const THRESHOLD = 75;
function CourseSummaryRow({
  course,
  studentId,
  index
}) {
  const { data: summary, isLoading } = useStudentAttendanceSummary(
    studentId,
    course.id
  );
  const pct = (summary == null ? void 0 : summary.percentage) ?? null;
  const hasData = summary && summary.total > 0n;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      "data-ocid": `student_record.course_row.${index}`,
      className: pct !== null && pct < THRESHOLD ? "bg-red-50/50 hover:bg-red-50/70" : "",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "font-mono text-xs", children: course.code }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 font-medium text-sm", children: course.name }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 7, className: "py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }) : hasData ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-emerald-700 font-medium text-sm", children: summary.present.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-red-600 font-medium text-sm", children: summary.absent.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-amber-600 font-medium text-sm", children: summary.late.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-blue-600 font-medium text-sm", children: summary.leave.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-orange-600 font-medium text-sm", children: summary.short.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center text-muted-foreground text-sm", children: summary.total.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `font-bold font-mono text-sm ${pct >= THRESHOLD ? "text-emerald-700" : pct >= THRESHOLD - 10 ? "text-amber-600" : "text-red-600"}`,
              children: [
                pct.toFixed(0),
                "%"
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2 text-center", children: pct >= THRESHOLD ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-500 mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-red-500 mx-auto" }) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          TableCell,
          {
            colSpan: 7,
            className: "py-2 text-center text-xs text-muted-foreground",
            children: "No records yet"
          }
        )
      ]
    }
  );
}
function StudentRecordPage() {
  var _a, _b;
  const { studentId } = useParams({ from: "/records/$studentId" });
  const studentIdBigInt = BigInt(studentId);
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { selectedProgramId, selectedSectionId } = useAppStore();
  const { data: students = [] } = useStudents(
    selectedProgramId,
    selectedSectionId
  );
  const { data: programs = [] } = usePrograms();
  const { data: sections = [] } = useSections(selectedProgramId);
  const student = students.find((s) => s.id === studentIdBigInt);
  const program = programs.find((p) => p.id === (student == null ? void 0 : student.programId));
  const section = sections.find((s) => s.id === (student == null ? void 0 : student.sectionId));
  const { data: primarySummary } = useStudentAttendanceSummary(
    studentIdBigInt,
    ((_a = courses[0]) == null ? void 0 : _a.id) ?? null
  );
  const overallPct = (primarySummary == null ? void 0 : primarySummary.percentage) ?? null;
  const pctColor = overallPct === null ? "text-muted-foreground" : overallPct >= THRESHOLD ? "text-emerald-700" : overallPct >= THRESHOLD - 10 ? "text-amber-600" : "text-red-600";
  const pctBadgeVariant = overallPct === null ? "secondary" : overallPct >= THRESHOLD ? "default" : "destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: (student == null ? void 0 : student.name) ?? `Student #${studentId}`,
      subtitle: "Attendance record & course-wise breakdown",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/records", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "h-8 gap-1.5 text-xs",
          "data-ocid": "student_record.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
            "Back"
          ]
        }
      ) }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl space-y-5", "data-ocid": "student_record.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-xl font-bold shrink-0", children: (student == null ? void 0 : student.name.slice(0, 2).toUpperCase()) ?? "??" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: (student == null ? void 0 : student.name) ?? `Student #${studentId}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-mono", children: [
                "Roll No: ",
                (student == null ? void 0 : student.rollNumber) ?? "—"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
                program && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: program.name }),
                section && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: section.name }),
                (student == null ? void 0 : student.email) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: student.email })
              ] })
            ] }),
            overallPct !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `font-display text-3xl font-bold ${pctColor}`,
                  children: [
                    overallPct.toFixed(0),
                    "%"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: pctBadgeVariant, className: "text-xs mt-1", children: overallPct >= THRESHOLD ? "Above Threshold" : "Short Attendance" })
            ] })
          ] }) })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-subtle",
            "data-ocid": "student_record.course_breakdown",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                "Course-wise Attendance Breakdown"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 px-0 pb-0", children: [
                coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 space-y-2 pb-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded" }, i)) }) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": "student_record.courses.empty_state",
                    className: "flex flex-col items-center gap-2 py-10 text-center px-6",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-8 w-8 text-muted-foreground/40" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No courses configured yet" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40 hover:bg-muted/40", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs w-24", children: "Code" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs", children: "Course Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-12", children: "P" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-12", children: "A" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-12", children: "L" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-12", children: "Lv" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-12", children: "Sh" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-14", children: "Tot" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-right w-16", children: "%" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-2 text-xs text-center w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Status" }) })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: courses.map((course, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CourseSummaryRow,
                    {
                      course,
                      studentId: studentIdBigInt,
                      index: idx + 1
                    },
                    course.id.toString()
                  )) })
                ] }) }),
                courses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2.5 bg-muted/20 border-t border-border flex items-center gap-4 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-medium", children: "P=Present · A=Absent · L=Late · Lv=Leave · Sh=Short" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-[10px] flex items-center gap-1 text-red-500", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
                    " Below ",
                    THRESHOLD,
                    "%"
                  ] })
                ] })
              ] })
            ]
          }
        ),
        primarySummary && primarySummary.total > 0n && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-subtle",
            "data-ocid": "student_record.summary_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
                "Quick Summary — ",
                ((_b = courses[0]) == null ? void 0 : _b.name) ?? "Primary Course"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center h-20 w-20 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "h-20 w-20 -rotate-90", viewBox: "0 0 80 80", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("title", { children: [
                        "Attendance ",
                        overallPct == null ? void 0 : overallPct.toFixed(0),
                        "%"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: "40",
                          cy: "40",
                          r: "32",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "8",
                          className: "text-muted/30"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: "40",
                          cy: "40",
                          r: "32",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "8",
                          strokeDasharray: `${2 * Math.PI * 32}`,
                          strokeDashoffset: `${2 * Math.PI * 32 * (1 - (overallPct ?? 0) / 100)}`,
                          className: pctColor,
                          strokeLinecap: "round"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `absolute text-sm font-bold font-display ${pctColor}`,
                        children: [
                          overallPct == null ? void 0 : overallPct.toFixed(0),
                          "%"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: overallPct !== null && overallPct >= THRESHOLD ? "✓ Above minimum requirement" : "⚠ Below attendance threshold" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      "Minimum required: ",
                      THRESHOLD,
                      "%"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-6 gap-2", children: [
                  {
                    key: "present",
                    label: "Present",
                    val: primarySummary.present,
                    status: AttendanceStatus.Present
                  },
                  {
                    key: "absent",
                    label: "Absent",
                    val: primarySummary.absent,
                    status: AttendanceStatus.Absent
                  },
                  {
                    key: "late",
                    label: "Late",
                    val: primarySummary.late,
                    status: AttendanceStatus.Late
                  },
                  {
                    key: "leave",
                    label: "Leave",
                    val: primarySummary.leave,
                    status: AttendanceStatus.Leave
                  },
                  {
                    key: "short",
                    label: "Short",
                    val: primarySummary.short,
                    status: AttendanceStatus.Short
                  },
                  {
                    key: "total",
                    label: "Total",
                    val: primarySummary.total,
                    status: null
                  }
                ].map((item) => {
                  const config = item.status ? ATTENDANCE_STATUS_CONFIG[item.status] : null;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-2.5 text-center", children: [
                    config ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `inline-block text-[10px] font-medium px-1.5 py-0.5 rounded mb-1 ${config.bgColor} ${config.color}`,
                        children: item.label
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-1", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: item.val.toString() })
                  ] }) }, item.key);
                }) })
              ] })
            ]
          }
        )
      ] })
    }
  );
}
export {
  StudentRecordPage as default
};
