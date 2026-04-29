import { r as reactExports, u as useAuth, j as jsxRuntimeExports, S as Skeleton, c as cn } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, a as CardContent, B as Button, b as CardHeader, d as CardTitle } from "./graduation-cap-nfkr07iq.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, P as Plus, D as Dialog, c as DialogContent, d as DialogHeader, e as DialogTitle } from "./tabs-DlyUwJaI.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DG3su06v.js";
import { u as useAppStore, L as Layout, C as Calendar, X } from "./Layout-CQeavRj2.js";
import { a as usePrograms, d as useSections, b as useCourses, l as useTimetableEntries, m as useAddTimetableEntry } from "./use-backend-BrkdvG-h.js";
import { C as Clock } from "./clock-lL_Fu_Cp.js";
import { T as TriangleAlert } from "./triangle-alert-g3otqbCD.js";
import "./index-BU_zscOs.js";
import "./check-CratGrIk.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
const DAYS_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WORK_DAYS = [1, 2, 3, 4, 5];
const DEFAULT_TIMES = {
  1: { start: "08:00", end: "09:00" },
  2: { start: "09:00", end: "10:00" },
  3: { start: "10:00", end: "11:00" },
  4: { start: "11:00", end: "12:00" },
  5: { start: "12:30", end: "13:30" },
  6: { start: "13:30", end: "14:30" },
  7: { start: "14:30", end: "15:30" },
  8: { start: "15:30", end: "16:30" }
};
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
  isSaving
}) {
  const [formDay, setFormDay] = reactExports.useState(day.toString());
  const [formPeriod, setFormPeriod] = reactExports.useState(period.toString());
  const [formCourseId, setFormCourseId] = reactExports.useState("");
  const [formStart, setFormStart] = reactExports.useState("");
  const [formEnd, setFormEnd] = reactExports.useState("");
  const [formRoom, setFormRoom] = reactExports.useState("");
  const [formNotes, setFormNotes] = reactExports.useState("");
  const [confirmDelete, setConfirmDelete] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    var _a;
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
        setFormCourseId(((_a = courses[0]) == null ? void 0 : _a.id.toString()) ?? "");
        const defaults = DEFAULT_TIMES[period] ?? {
          start: "08:00",
          end: "09:00"
        };
        setFormStart(defaults.start);
        setFormEnd(defaults.end);
        setFormRoom("");
        setFormNotes("");
      }
    }
  }, [open, day, period, existingEntry, courses]);
  function handleSubmit(e) {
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
    const entry = {
      id: 0n,
      dayOfWeek: BigInt(formDay),
      lectureNumber: BigInt(formPeriod),
      startTime: formStart,
      endTime: formEnd,
      courseId: BigInt(formCourseId),
      sectionId,
      programId,
      lecturerPrincipal: {
        toText: () => "2vxsx-fae"
      },
      isBreak: false
    };
    onSave(entry);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "timetable.slot_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base", children: [
      existingEntry ? "Edit Slot" : "Add Slot",
      " —",
      " ",
      DAYS_FULL[Number.parseInt(formDay)],
      ", Period ",
      formPeriod
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Day" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: formDay, onValueChange: setFormDay, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "timetable.slot_day_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d.toString(), children: DAYS_FULL[d] }, d)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Period" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: formPeriod,
              onValueChange: (v) => {
                setFormPeriod(v);
                const t = DEFAULT_TIMES[Number.parseInt(v)];
                if (t && !existingEntry) {
                  setFormStart(t.start);
                  setFormEnd(t.end);
                }
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "timetable.slot_period_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [1, 2, 3, 4, 5, 6, 7, 8].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: p.toString(), children: [
                  "Period ",
                  p
                ] }, p)) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Course" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: formCourseId, onValueChange: setFormCourseId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "timetable.slot_course_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select course" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.id.toString(), children: [
            c.code,
            " — ",
            c.name
          ] }, c.id.toString())) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Start Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "time",
              value: formStart,
              onChange: (e) => setFormStart(e.target.value),
              "data-ocid": "timetable.slot_start_input",
              className: "h-9"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "End Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "time",
              value: formEnd,
              onChange: (e) => setFormEnd(e.target.value),
              "data-ocid": "timetable.slot_end_input",
              className: "h-9"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Room (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "e.g. Lab 3, Room 201",
            value: formRoom,
            onChange: (e) => setFormRoom(e.target.value),
            "data-ocid": "timetable.slot_room_input",
            className: "h-9"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Notes (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Any additional notes",
            value: formNotes,
            onChange: (e) => setFormNotes(e.target.value),
            "data-ocid": "timetable.slot_notes_input",
            className: "h-9"
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "timetable.slot_error_state",
          className: "flex items-center gap-2 rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 text-destructive shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
        existingEntry && onDelete ? confirmDelete ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-destructive", children: "Delete this slot?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "destructive",
              className: "h-7 text-xs",
              onClick: onDelete,
              "data-ocid": "timetable.slot_confirm_button",
              children: "Yes, delete"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              className: "h-7 text-xs",
              onClick: () => setConfirmDelete(false),
              "data-ocid": "timetable.slot_cancel_button",
              children: "Cancel"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            className: "h-8 text-xs text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/5",
            onClick: () => setConfirmDelete(true),
            "data-ocid": "timetable.slot_delete_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5 mr-1" }),
              " Delete"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "h-8 text-xs",
              onClick: onClose,
              "data-ocid": "timetable.slot_close_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "sm",
              className: "h-8 text-xs",
              disabled: isSaving,
              "data-ocid": "timetable.slot_submit_button",
              children: isSaving ? "Saving…" : existingEntry ? "Update" : "Add Slot"
            }
          )
        ] })
      ] })
    ] })
  ] }) });
}
function GridCell({
  entry,
  course,
  onClick,
  onDelete,
  isAdmin
}) {
  if (!entry) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0 align-top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "w-full h-14 flex items-center justify-center hover:bg-primary/5 transition-colors group",
        onClick,
        "aria-label": "Add slot",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 text-primary/30 group-hover:text-primary/70 transition-colors" })
      }
    ) });
  }
  if (entry.isBreak) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-2 py-1.5 text-center bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Break" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0 align-top group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "w-full h-full px-1.5 py-1.5 hover:bg-primary/5 transition-colors text-left relative",
      onClick,
      "aria-label": `Edit ${(course == null ? void 0 : course.name) ?? "slot"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "text-[10px] mb-0.5 w-full justify-center font-mono",
            children: (course == null ? void 0 : course.code) ?? "???"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-medium text-foreground text-center leading-tight truncate", children: (course == null ? void 0 : course.name) ?? "Unknown" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground text-center font-mono mt-0.5", children: [
          entry.startTime,
          "–",
          entry.endTime
        ] }),
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive/10 border border-destructive/20 items-center justify-center hidden group-hover:flex hover:bg-destructive hover:text-destructive-foreground transition-colors z-10",
            onClick: (e) => {
              e.stopPropagation();
              onDelete();
            },
            "aria-label": "Delete slot",
            type: "button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-2.5 w-2.5" })
          }
        )
      ]
    }
  ) });
}
function TimetablePage() {
  const {
    selectedProgramId,
    selectedSectionId,
    setSelectedProgramId,
    setSelectedSectionId
  } = useAppStore();
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: sections = [] } = useSections(selectedProgramId);
  const { data: courses = [] } = useCourses();
  const { data: entries = [], isLoading: entriesLoading } = useTimetableEntries(
    selectedProgramId,
    selectedSectionId
  );
  const addEntry = useAddTimetableEntry();
  const [viewMode, setViewMode] = reactExports.useState("weekly");
  const [selectedDay, setSelectedDay] = reactExports.useState(1);
  const [selectedPeriod, setSelectedPeriod] = reactExports.useState(1);
  const [mobileDay, setMobileDay] = reactExports.useState(1);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [modalDay, setModalDay] = reactExports.useState(1);
  const [modalPeriod, setModalPeriod] = reactExports.useState(1);
  const [modalEntry, setModalEntry] = reactExports.useState(null);
  const [localDeleted, setLocalDeleted] = reactExports.useState(
    () => /* @__PURE__ */ new Set()
  );
  const courseMap = reactExports.useMemo(
    () => new Map(courses.map((c) => [c.id.toString(), c])),
    [courses]
  );
  const activeEntries = reactExports.useMemo(
    () => entries.filter(
      (e) => !localDeleted.has(`${e.dayOfWeek}-${e.lectureNumber}-${e.courseId}`)
    ),
    [entries, localDeleted]
  );
  function getEntry(day, period) {
    return activeEntries.find(
      (e) => Number(e.dayOfWeek) === day && Number(e.lectureNumber) === period
    );
  }
  function openModal(day, period) {
    setModalDay(day);
    setModalPeriod(period);
    setModalEntry(getEntry(day, period) ?? null);
    setModalOpen(true);
  }
  function handleSave(entry) {
    addEntry.mutate(entry, {
      onSuccess: () => setModalOpen(false),
      onError: () => setModalOpen(false)
    });
  }
  function handleDelete() {
    if (!modalEntry) return;
    const key = `${modalEntry.dayOfWeek}-${modalEntry.lectureNumber}-${modalEntry.courseId}`;
    setLocalDeleted((prev) => new Set(prev).add(key));
    setModalOpen(false);
  }
  function handleCellDelete(entry) {
    const key = `${entry.dayOfWeek}-${entry.lectureNumber}-${entry.courseId}`;
    setLocalDeleted((prev) => new Set(prev).add(key));
  }
  const { isAdmin } = useAuth();
  function PeriodLabel({ period }) {
    const t = DEFAULT_TIMES[period];
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-2 py-2 bg-muted/30 w-24 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs font-bold text-foreground", children: [
        "P",
        period
      ] }),
      t && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-mono leading-tight", children: [
        t.start,
        "–",
        t.end
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Timetable", subtitle: "Class schedule and period allocation", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "timetable.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Program" }),
            programsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: (selectedProgramId == null ? void 0 : selectedProgramId.toString()) ?? "",
                onValueChange: (v) => setSelectedProgramId(BigInt(v)),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9",
                      "data-ocid": "timetable.program_select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All programs" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    SelectItem,
                    {
                      value: p.id.toString(),
                      children: [
                        p.name,
                        " — Year ",
                        p.year.toString()
                      ]
                    },
                    p.id.toString()
                  )) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Section" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: (selectedSectionId == null ? void 0 : selectedSectionId.toString()) ?? "",
                onValueChange: (v) => setSelectedSectionId(BigInt(v)),
                disabled: !selectedProgramId,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9",
                      "data-ocid": "timetable.section_select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectValue,
                        {
                          placeholder: selectedProgramId ? "Select section" : "Select program first"
                        }
                      )
                    }
                  ),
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
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tabs,
          {
            value: viewMode,
            onValueChange: (v) => setViewMode(v),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "h-9", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "weekly",
                  className: "text-xs",
                  "data-ocid": "timetable.weekly_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 mr-1.5" }),
                    "Weekly"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "day",
                  className: "text-xs",
                  "data-ocid": "timetable.day_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 mr-1.5" }),
                    "Day"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "period",
                  className: "text-xs",
                  "data-ocid": "timetable.period_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5 mr-1.5" }),
                    "Period"
                  ]
                }
              )
            ] })
          }
        )
      ] }) }) }),
      viewMode === "day" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: selectedDay === d ? "default" : "outline",
          size: "sm",
          className: "h-8 text-xs",
          onClick: () => setSelectedDay(d),
          "data-ocid": `timetable.day_picker.${d}`,
          children: DAYS_FULL[d]
        },
        d
      )) }) }) }),
      viewMode === "period" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: [1, 2, 3, 4, 5, 6, 7, 8].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: selectedPeriod === p ? "default" : "outline",
          size: "sm",
          className: "h-8 text-xs font-mono",
          onClick: () => setSelectedPeriod(p),
          "data-ocid": `timetable.period_picker.${p}`,
          children: [
            "P",
            p,
            DEFAULT_TIMES[p] && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px] opacity-70", children: DEFAULT_TIMES[p].start })
          ]
        },
        p
      )) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-primary" }),
            viewMode === "weekly" && "Weekly Schedule",
            viewMode === "day" && `${DAYS_FULL[selectedDay]} Schedule`,
            viewMode === "period" && `Period ${selectedPeriod} — All Days`
          ] }),
          isAdmin && selectedProgramId && selectedSectionId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-7 text-xs gap-1",
              onClick: () => openModal(selectedDay, 1),
              "data-ocid": "timetable.add_slot_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                " Add Slot"
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 pb-4", children: entriesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 px-5 pt-2", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          viewMode === "weekly" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 px-4 pt-3 pb-1 sm:hidden overflow-x-auto", children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: cn(
                  "shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors border",
                  mobileDay === d ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:bg-muted"
                ),
                onClick: () => setMobileDay(d),
                "data-ocid": `timetable.mobile_day.${d}`,
                children: DAYS_SHORT[d]
              },
              d
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block overflow-x-auto px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse min-w-[580px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-2 py-2 text-left text-xs font-semibold text-muted-foreground w-24", children: "Period" }),
                WORK_DAYS.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border px-2 py-2 text-center text-xs font-semibold text-muted-foreground",
                    children: DAYS_FULL[day]
                  },
                  day
                ))
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [1, 2, 3, 4, 5, 6, 7, 8].map((period) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodLabel, { period }),
                WORK_DAYS.map((day) => {
                  const entry = getEntry(day, period);
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    GridCell,
                    {
                      entry,
                      course: entry ? courseMap.get(
                        entry.courseId.toString()
                      ) : void 0,
                      onClick: () => openModal(day, period),
                      onDelete: () => entry && handleCellDelete(entry),
                      isAdmin
                    },
                    day
                  );
                })
              ] }, period)) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:hidden px-3 pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-lg border border-border", children: [1, 2, 3, 4, 5, 6, 7, 8].map((period) => {
              const entry = getEntry(mobileDay, period);
              const course = entry ? courseMap.get(entry.courseId.toString()) : void 0;
              const t = DEFAULT_TIMES[period];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "flex items-center gap-3 border-b border-border last:border-b-0",
                    entry && !entry.isBreak ? "bg-card" : "bg-muted/10"
                  ),
                  "data-ocid": `timetable.mobile_slot.${period}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "flex flex-1 items-center gap-3 px-3 py-3 hover:bg-primary/5 transition-colors text-left",
                        onClick: () => openModal(mobileDay, period),
                        "aria-label": `Period ${period} slot`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-14 shrink-0 text-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-xs font-bold font-mono text-primary", children: [
                              "P",
                              period
                            ] }),
                            t && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-mono", children: t.start })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: entry && !entry.isBreak ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: (course == null ? void 0 : course.name) ?? "Unknown" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                              course == null ? void 0 : course.code,
                              " · ",
                              entry.startTime,
                              "–",
                              entry.endTime
                            ] })
                          ] }) : (entry == null ? void 0 : entry.isBreak) ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Break" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground/50", children: "Free slot" }) })
                        ]
                      }
                    ),
                    entry && !entry.isBreak && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mr-3 h-6 w-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
                        onClick: () => handleCellDelete(entry),
                        "aria-label": "Delete slot",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ]
                },
                period
              );
            }) }) })
          ] }),
          viewMode === "day" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto px-1 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-2 py-2 text-left text-xs font-semibold text-muted-foreground w-24", children: "Period" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground", children: "Course" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden sm:table-cell", children: "Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-3 py-2 text-left text-xs font-semibold text-muted-foreground hidden md:table-cell", children: "Section" }),
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border border-border px-2 py-2 w-10" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [1, 2, 3, 4, 5, 6, 7, 8].map((period) => {
              var _a;
              const entry = getEntry(selectedDay, period);
              const course = entry ? courseMap.get(entry.courseId.toString()) : void 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-primary/5 transition-colors",
                  "data-ocid": `timetable.day_row.${period}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodLabel, { period }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "text-left w-full",
                        onClick: () => openModal(selectedDay, period),
                        "aria-label": `Period ${period} detail`,
                        children: entry && !entry.isBreak ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "secondary",
                              className: "text-xs mr-2 font-mono",
                              children: course == null ? void 0 : course.code
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: course == null ? void 0 : course.name })
                        ] }) : (entry == null ? void 0 : entry.isBreak) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Break" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground/40 flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
                          " Add course"
                        ] })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-3 py-2 text-xs text-muted-foreground font-mono hidden sm:table-cell", children: entry ? `${entry.startTime}–${entry.endTime}` : DEFAULT_TIMES[period] ? `${DEFAULT_TIMES[period].start}–${DEFAULT_TIMES[period].end}` : "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-3 py-2 text-xs text-muted-foreground hidden md:table-cell", children: selectedSectionId ? ((_a = sections.find(
                      (s) => s.id === selectedSectionId
                    )) == null ? void 0 : _a.name) ?? "—" : "All sections" }),
                    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-2 py-2", children: entry && !entry.isBreak && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "h-6 w-6 rounded flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors mx-auto",
                        onClick: () => handleCellDelete(entry),
                        "aria-label": "Delete slot",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                      }
                    ) })
                  ]
                },
                period
              );
            }) })
          ] }) }),
          viewMode === "period" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto px-1 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/40", children: WORK_DAYS.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "border border-border px-3 py-2 text-center text-xs font-semibold text-muted-foreground",
                children: DAYS_FULL[day]
              },
              day
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: WORK_DAYS.map((day) => {
              const entry = getEntry(day, selectedPeriod);
              const course = entry ? courseMap.get(entry.courseId.toString()) : void 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "border border-border p-0 text-center",
                  "data-ocid": `timetable.period_cell.${day}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "w-full px-2 py-3 hover:bg-primary/5 transition-colors",
                      onClick: () => openModal(day, selectedPeriod),
                      "aria-label": `${DAYS_FULL[day]} period ${selectedPeriod}`,
                      children: entry && !entry.isBreak ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "secondary",
                            className: "text-xs mb-1 font-mono",
                            children: course == null ? void 0 : course.code
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: course == null ? void 0 : course.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground font-mono mt-0.5", children: [
                          entry.startTime,
                          "–",
                          entry.endTime
                        ] })
                      ] }) : (entry == null ? void 0 : entry.isBreak) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Break" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 py-2 opacity-40 hover:opacity-100 transition-opacity", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 text-primary" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Add" })
                      ] })
                    }
                  )
                },
                day
              );
            }) }) })
          ] }) }),
          activeEntries.length === 0 && !entriesLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "timetable.empty_state",
              className: "flex flex-col items-center gap-3 py-10 text-center px-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-6 w-6 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No timetable entries" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: !selectedProgramId ? "Select a program and section, then click any cell to add a slot" : "Click any cell in the grid to add a class slot" })
                ] }),
                selectedProgramId && selectedSectionId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-8 text-xs gap-1 mt-1",
                    onClick: () => openModal(1, 1),
                    "data-ocid": "timetable.empty_add_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                      " Add First Slot"
                    ]
                  }
                )
              ]
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-1 pb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Legend:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-5 rounded-sm bg-secondary border border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Assigned" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-5 rounded-sm bg-muted/20 border border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Break" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-5 rounded-sm border border-dashed border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Free (click to add)" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SlotModal,
      {
        open: modalOpen,
        onClose: () => setModalOpen(false),
        day: modalDay,
        period: modalPeriod,
        existingEntry: modalEntry,
        courses,
        programId: selectedProgramId,
        sectionId: selectedSectionId,
        onSave: handleSave,
        onDelete: modalEntry ? handleDelete : void 0,
        isSaving: addEntry.isPending
      }
    )
  ] });
}
export {
  TimetablePage as default
};
