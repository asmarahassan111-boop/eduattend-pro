import { a as useNavigate, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, b as CardHeader, d as CardTitle, a as CardContent, B as Button } from "./graduation-cap-nfkr07iq.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DG3su06v.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { u as useAppStore, L as Layout, a as ChevronRight } from "./Layout-CQeavRj2.js";
import { a as usePrograms, d as useSections, b as useCourses, e as useAttendanceSession, f as useCreateAttendanceSession, C as ClipboardCheck } from "./use-backend-BrkdvG-h.js";
import { C as Clock } from "./clock-lL_Fu_Cp.js";
import "./index-BU_zscOs.js";
import "./check-CratGrIk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode);
function FilterSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" });
}
function AttendancePage() {
  const navigate = useNavigate();
  const {
    selectedProgramId,
    selectedSectionId,
    selectedCourseId,
    selectedDate,
    setSelectedProgramId,
    setSelectedSectionId,
    setSelectedCourseId,
    setSelectedDate
  } = useAppStore();
  const [lectureNumber, setLectureNumber] = reactExports.useState("1");
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [], isLoading: sectionsLoading } = useSections(selectedProgramId);
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const dateTimestamp = selectedDate ? BigInt(new Date(selectedDate).getTime()) : null;
  const { data: existingSession, isLoading: sessionLoading } = useAttendanceSession(selectedCourseId, selectedSectionId, dateTimestamp);
  const createSession = useCreateAttendanceSession();
  const canProceed = selectedProgramId && selectedSectionId && selectedCourseId && selectedDate;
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
      courseId: selectedCourseId,
      programId: selectedProgramId,
      sectionId: selectedSectionId,
      date: dateTimestamp,
      lectureNumber: BigInt(lectureNumber)
    });
    if (result.__kind__ === "ok") {
      navigate({ to: `/attendance/${result.ok.toString()}` });
    } else {
      ue.error(`Failed to create session: ${result.err}`);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Take Attendance",
      subtitle: "Select class details to begin marking attendance",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl space-y-6", "data-ocid": "attendance.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4 text-primary" }),
            "Session Setup"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "date",
                    value: selectedDate,
                    onChange: (e) => setSelectedDate(e.target.value),
                    className: "w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "attendance.date_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Program / Class" }),
              programsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedProgramId == null ? void 0 : selectedProgramId.toString()) ?? "",
                  onValueChange: (v) => setSelectedProgramId(BigInt(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "attendance.program_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select program..." }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: p.id.toString(), children: [
                      p.name,
                      " — Year ",
                      p.year.toString()
                    ] }, p.id.toString())) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Section / Group" }),
              sectionsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedSectionId == null ? void 0 : selectedSectionId.toString()) ?? "",
                  onValueChange: (v) => setSelectedSectionId(BigInt(v)),
                  disabled: !selectedProgramId,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "attendance.section_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectValue,
                      {
                        placeholder: selectedProgramId ? "Select section..." : "Select program first"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.id.toString(), children: s.name }, s.id.toString())) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Subject / Course" }),
              coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: (selectedCourseId == null ? void 0 : selectedCourseId.toString()) ?? "",
                  onValueChange: (v) => setSelectedCourseId(BigInt(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "attendance.course_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select course..." }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.id.toString(), children: [
                      "[",
                      c.code,
                      "] ",
                      c.name
                    ] }, c.id.toString())) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Lecture / Period Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: lectureNumber, onValueChange: setLectureNumber, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "attendance.lecture_number_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select lecture..." }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: n.toString(), children: [
                  "Lecture ",
                  n
                ] }, n)) })
              ] })
            ] })
          ] })
        ] }),
        canProceed && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border-primary/20 bg-primary/5 shadow-subtle",
            "data-ocid": "attendance.session_preview",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold text-foreground", children: "Session Preview" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Program:" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: (selectedProgram == null ? void 0 : selectedProgram.name) ?? "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Section:" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: (selectedSection == null ? void 0 : selectedSection.name) ?? "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Course:" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: (selectedCourse == null ? void 0 : selectedCourse.name) ?? "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Lecture:" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                    "#",
                    lectureNumber
                  ] })
                ] })
              ] }),
              !sessionLoading && existingSession && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-primary/20 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                  " Session already exists"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click to continue marking" })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "w-full h-11 gap-2 font-display font-medium",
            disabled: !canProceed || createSession.isPending,
            onClick: handleStartSession,
            "data-ocid": "attendance.start_session_button",
            children: createSession.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" }),
              "Starting Session..."
            ] }) : existingSession ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4" }),
              "Continue Marking Attendance ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4" }),
              "Start Attendance Session ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            ] })
          }
        ),
        !canProceed && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-center text-muted-foreground",
            "data-ocid": "attendance.validation_hint",
            children: "Please select all fields above to continue"
          }
        )
      ] })
    }
  );
}
export {
  AttendancePage as default
};
