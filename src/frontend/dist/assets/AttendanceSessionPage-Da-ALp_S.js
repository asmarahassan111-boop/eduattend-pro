import { e as useParams, r as reactExports, j as jsxRuntimeExports, S as Skeleton, A as AttendanceStatus, c as cn } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, B as Button, C as Card, b as CardHeader, d as CardTitle, a as CardContent } from "./graduation-cap-nfkr07iq.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { u as useAppStore, L as Layout } from "./Layout-CQeavRj2.js";
import { g as useAttendanceRecords, h as useStudents, i as useCreateOrUpdateAttendanceRecord } from "./use-backend-BrkdvG-h.js";
import { C as CircleCheck, A as ATTENDANCE_STATUS_CONFIG } from "./types-BZ-aM7BF.js";
import { S as Search } from "./search-DwBuIH7O.js";
import { P as Printer } from "./printer-HxY7Xarz.js";
import { U as Users } from "./users-B57SjScM.js";
import { C as Clock } from "./clock-lL_Fu_Cp.js";
import { C as Check } from "./check-CratGrIk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18", key: "16swn3" }],
  ["path", { d: "M21 15.5V6a2 2 0 0 0-2-2H9.5", key: "yhw86o" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M3 10h7", key: "1wap6i" }],
  ["path", { d: "M21 10h-5.5", key: "quycpq" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const CalendarOff = createLucideIcon("calendar-off", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const STATUS_BUTTONS = [
  {
    status: AttendanceStatus.Present,
    label: "Present",
    shortLabel: "P",
    icon: CircleCheck
  },
  {
    status: AttendanceStatus.Absent,
    label: "Absent",
    shortLabel: "A",
    icon: CircleX
  },
  {
    status: AttendanceStatus.Late,
    label: "Late",
    shortLabel: "L",
    icon: Clock
  },
  {
    status: AttendanceStatus.Leave,
    label: "Leave",
    shortLabel: "V",
    icon: CalendarOff
  },
  {
    status: AttendanceStatus.Short,
    label: "Short",
    shortLabel: "S",
    icon: CircleAlert
  }
];
function SessionSummaryBar({
  students,
  records
}) {
  const counts = {
    total: students.length,
    present: records.filter((r) => r.status === AttendanceStatus.Present).length,
    absent: records.filter((r) => r.status === AttendanceStatus.Absent).length,
    late: records.filter((r) => r.status === AttendanceStatus.Late).length,
    leave: records.filter((r) => r.status === AttendanceStatus.Leave).length,
    short: records.filter((r) => r.status === AttendanceStatus.Short).length,
    marked: records.length
  };
  const summaryItems = [
    {
      key: "total",
      label: "Total",
      value: counts.total,
      color: "text-foreground",
      bg: "bg-muted/40"
    },
    {
      key: "present",
      label: "Present",
      value: counts.present,
      color: "text-emerald-700",
      bg: "bg-emerald-50 border-emerald-100"
    },
    {
      key: "absent",
      label: "Absent",
      value: counts.absent,
      color: "text-red-700",
      bg: "bg-red-50 border-red-100"
    },
    {
      key: "late",
      label: "Late",
      value: counts.late,
      color: "text-amber-700",
      bg: "bg-amber-50 border-amber-100"
    },
    {
      key: "leave",
      label: "Leave",
      value: counts.leave,
      color: "text-blue-700",
      bg: "bg-blue-50 border-blue-100"
    },
    {
      key: "short",
      label: "Short",
      value: counts.short,
      color: "text-orange-700",
      bg: "bg-orange-50 border-orange-100"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-3 sm:grid-cols-6 gap-2",
      "data-ocid": "attendance_session.summary",
      children: summaryItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn("border shadow-subtle", item.bg), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-3 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("font-display text-2xl font-bold", item.color), children: item.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.label })
      ] }) }, item.key))
    }
  );
}
function AutoSaveIndicator({ saving }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "flex items-center gap-1.5 text-xs transition-smooth",
        saving ? "text-amber-600" : "text-emerald-600"
      ),
      "data-ocid": "attendance_session.auto_save_indicator",
      children: saving ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }),
        "Saving..."
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
        "All changes saved"
      ] })
    }
  );
}
function StudentRow({
  student,
  sessionId,
  existingRecord,
  index,
  onSavingChange
}) {
  const [status, setStatus] = reactExports.useState(
    (existingRecord == null ? void 0 : existingRecord.status) ?? null
  );
  const [leaveReason, setLeaveReason] = reactExports.useState(
    (existingRecord == null ? void 0 : existingRecord.leaveReason) ?? ""
  );
  const [remarks, setRemarks] = reactExports.useState((existingRecord == null ? void 0 : existingRecord.remarks) ?? "");
  const mutation = useCreateOrUpdateAttendanceRecord();
  const leaveReasonTimerRef = reactExports.useRef(
    null
  );
  const remarksTimerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if ((existingRecord == null ? void 0 : existingRecord.status) !== void 0) {
      setStatus(existingRecord.status);
    }
  }, [existingRecord == null ? void 0 : existingRecord.status]);
  async function saveRecord(newStatus, lr, rm) {
    onSavingChange(true);
    try {
      const result = await mutation.mutateAsync({
        sessionId,
        studentId: student.id,
        status: newStatus,
        leaveReason: lr || null,
        remarks: rm || null
      });
      if (result.__kind__ === "err") {
        ue.error(`Failed: ${result.err}`);
      }
    } finally {
      onSavingChange(false);
    }
  }
  async function handleStatus(newStatus) {
    setStatus(newStatus);
    await saveRecord(newStatus, leaveReason, remarks);
  }
  function handleLeaveReasonChange(val) {
    setLeaveReason(val);
    if (status) {
      if (leaveReasonTimerRef.current)
        clearTimeout(leaveReasonTimerRef.current);
      leaveReasonTimerRef.current = setTimeout(() => {
        saveRecord(status, val, remarks);
      }, 800);
    }
  }
  function handleRemarksChange(val) {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `attendance_session.student.item.${index}`,
      className: "border-b border-border hover:bg-muted/20 transition-smooth group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 w-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-semibold text-muted-foreground", children: student.rollNumber }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold font-display", children: student.name.charAt(0).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground font-body truncate", children: student.name }),
          statusConfig && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: cn(
                "text-xs px-1.5 py-0 border hidden sm:inline-flex shrink-0",
                statusConfig.bgColor,
                statusConfig.color,
                statusConfig.borderColor
              ),
              children: statusConfig.label
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "fieldset",
          {
            className: "flex items-center gap-1 border-0 p-0 m-0",
            "aria-label": "Attendance status",
            children: STATUS_BUTTONS.map(({ status: s, label, shortLabel }) => {
              const cfg = ATTENDANCE_STATUS_CONFIG[s];
              const isActive = status === s;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleStatus(s),
                  "data-ocid": `attendance_session.${label.toLowerCase()}_button.${index}`,
                  title: label,
                  "aria-pressed": isActive,
                  className: cn(
                    "h-7 min-w-[2rem] px-1.5 rounded-md text-xs font-semibold border transition-smooth",
                    isActive ? cn(cfg.bgColor, cfg.borderColor, cfg.color) : "border-border text-muted-foreground hover:bg-muted"
                  ),
                  children: shortLabel
                },
                s
              );
            })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 w-44 hidden md:table-cell", children: isLeave ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Reason...",
            value: leaveReason,
            onChange: (e) => handleLeaveReasonChange(e.target.value),
            className: "h-7 text-xs",
            "data-ocid": `attendance_session.leave_reason.${index}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Remarks...",
            value: remarks,
            onChange: (e) => handleRemarksChange(e.target.value),
            className: "h-7 text-xs",
            "data-ocid": `attendance_session.remarks.${index}`
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 w-8 text-center", children: mutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin text-muted-foreground mx-auto" }) })
      ]
    }
  );
}
function AttendanceSessionPage() {
  const { sessionId } = useParams({ from: "/attendance/$sessionId" });
  const sessionIdBigInt = BigInt(sessionId);
  const { selectedProgramId, selectedSectionId } = useAppStore();
  const [search, setSearch] = reactExports.useState("");
  const [globalSaving, setGlobalSaving] = reactExports.useState(false);
  const savingCountRef = reactExports.useRef(0);
  const { data: records = [], isLoading: recordsLoading } = useAttendanceRecords(sessionIdBigInt);
  const { data: students = [], isLoading: studentsLoading } = useStudents(
    selectedProgramId,
    selectedSectionId
  );
  const markAll = useCreateOrUpdateAttendanceRecord();
  const recordMap = new Map(records.map((r) => [r.studentId.toString(), r]));
  const filteredStudents = students.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );
  const handleSavingChange = reactExports.useCallback((saving) => {
    savingCountRef.current = Math.max(
      0,
      savingCountRef.current + (saving ? 1 : -1)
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
        remarks: null
      });
      if (result.__kind__ === "err") failed++;
    }
    setGlobalSaving(false);
    if (failed > 0) {
      ue.error(`${failed} records failed to save`);
    } else {
      ue.success(`All ${students.length} students marked as Present`);
    }
  }
  async function handleClearAll() {
    ue.info("Use individual status buttons to update attendance.");
  }
  function handlePrint() {
    window.print();
  }
  const isLoading = studentsLoading || recordsLoading;
  const markedCount = records.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Mark Attendance",
      subtitle: `Session #${sessionId}`,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AutoSaveIndicator, { saving: globalSaving }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: handlePrint,
            className: "h-8 gap-1.5 hidden sm:flex",
            "data-ocid": "attendance_session.print_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
              "Print"
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "attendance_session.page", children: [
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-6 gap-2", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SessionSummaryBar, { students, records }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                placeholder: "Search by name or roll number...",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                "data-ocid": "attendance_session.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handleMarkAllPresent,
                disabled: markAll.isPending || isLoading,
                className: "h-8 text-xs gap-1.5",
                "data-ocid": "attendance_session.mark_all_present_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-600" }),
                  "All Present"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleClearAll,
                className: "h-8 text-xs gap-1.5 text-muted-foreground",
                "data-ocid": "attendance_session.clear_all_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
                  "Clear"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handlePrint,
                className: "h-8 gap-1.5 sm:hidden",
                "data-ocid": "attendance_session.print_button_mobile",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 border-b border-border bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }),
              "Attendance Register",
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs ml-1", children: [
                filteredStudents.length,
                " students"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              markedCount,
              " of ",
              students.length,
              " marked"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 px-4 py-3 border-b border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-12 rounded" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-7 rounded-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 flex-1 max-w-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 ml-auto", children: [1, 2, 3, 4, 5].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-8 rounded-md" }, j)) })
              ]
            },
            i
          )) }) : filteredStudents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "attendance_session.empty_state",
              className: "flex flex-col items-center gap-3 py-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-6 w-6 text-muted-foreground/50" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: search ? "No students match your search" : "No students in this section" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: search ? "Try a different name or roll number" : "Students must be added via the Admin panel" })
                ] })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "table",
            {
              className: "w-full text-sm",
              "data-ocid": "attendance_session.table",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-xs font-semibold text-muted-foreground w-16", children: "Roll" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-xs font-semibold text-muted-foreground", children: "Student Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("th", { className: "px-3 py-2 text-left text-xs font-semibold text-muted-foreground", children: [
                    "Status",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-muted-foreground/60 font-normal hidden sm:inline", children: "P · A · L · V · S" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden md:table-cell w-44", children: "Reason / Remarks" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 w-8" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { "data-ocid": "attendance_session.list", children: filteredStudents.map((student, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StudentRow,
                  {
                    student,
                    sessionId: sessionIdBigInt,
                    existingRecord: recordMap.get(student.id.toString()),
                    index: idx + 1,
                    onSavingChange: handleSavingChange
                  },
                  student.id.toString()
                )) })
              ]
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden print:block mt-4 text-xs text-muted-foreground text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Session #",
          sessionId,
          " — Printed on ",
          (/* @__PURE__ */ new Date()).toLocaleDateString()
        ] }) })
      ] })
    }
  );
}
export {
  AttendanceSessionPage as default
};
