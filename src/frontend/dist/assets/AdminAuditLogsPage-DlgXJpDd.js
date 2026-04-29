import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, a as CardContent, b as CardHeader, d as CardTitle, B as Button } from "./graduation-cap-nfkr07iq.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DG3su06v.js";
import { L as Layout, C as Calendar, S as Settings, g as ChevronLeft, a as ChevronRight } from "./Layout-CQeavRj2.js";
import { s as useAuditLogs, t as useAuditLogCount, B as BookOpen, C as ClipboardCheck } from "./use-backend-BrkdvG-h.js";
import { S as Search } from "./search-DwBuIH7O.js";
import { U as Users } from "./users-B57SjScM.js";
import { S as Shield } from "./shield-B7BD8xFv.js";
import "./index-BU_zscOs.js";
import "./check-CratGrIk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 15H6a4 4 0 0 0-4 4v2", key: "1nfge6" }],
  ["path", { d: "m14.305 16.53.923-.382", key: "1itpsq" }],
  ["path", { d: "m15.228 13.852-.923-.383", key: "eplpkm" }],
  ["path", { d: "m16.852 12.228-.383-.923", key: "13v3q0" }],
  ["path", { d: "m16.852 17.772-.383.924", key: "1i8mnm" }],
  ["path", { d: "m19.148 12.228.383-.923", key: "1q8j1v" }],
  ["path", { d: "m19.53 18.696-.382-.924", key: "vk1qj3" }],
  ["path", { d: "m20.772 13.852.924-.383", key: "n880s0" }],
  ["path", { d: "m20.772 16.148.924.383", key: "1g6xey" }],
  ["circle", { cx: "18", cy: "15", r: "3", key: "gjjjvw" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCog = createLucideIcon("user-cog", __iconNode);
const PAGE_SIZE = 50;
const RESOURCE_TYPES = [
  { value: "all", label: "All Resources" },
  { value: "Attendance", label: "Attendance" },
  { value: "Timetable", label: "Timetable" },
  { value: "Academic", label: "Academic" },
  { value: "Profile", label: "Profile" },
  { value: "Settings", label: "Settings" }
];
const ACTION_TYPES = [
  { value: "all", label: "All Actions" },
  { value: "CreateSession", label: "Create Session" },
  { value: "UpdateRecord", label: "Update Record" },
  { value: "DeleteRecord", label: "Delete Record" },
  { value: "DeleteSession", label: "Delete Session" },
  { value: "AddProgram", label: "Add Program" },
  { value: "AddSection", label: "Add Section" },
  { value: "AddCourse", label: "Add Course" },
  { value: "AssignLecturer", label: "Assign Lecturer" },
  { value: "AddStudent", label: "Add Student" },
  { value: "UpdateProfile", label: "Update Profile" },
  { value: "UpdateSettings", label: "Update Settings" },
  { value: "AddTimetableEntry", label: "Add Timetable Entry" },
  { value: "DeleteTimetableEntry", label: "Delete Timetable Entry" },
  { value: "UpdateTimetableEntry", label: "Update Timetable Entry" }
];
const ACTION_STYLE = {
  CreateSession: {
    icon: ClipboardCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  UpdateRecord: { icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
  DeleteRecord: { icon: Activity, color: "text-destructive", bg: "bg-red-50" },
  DeleteSession: { icon: Activity, color: "text-destructive", bg: "bg-red-50" },
  AddProgram: { icon: BookOpen, color: "text-violet-600", bg: "bg-violet-50" },
  AddSection: { icon: Users, color: "text-violet-600", bg: "bg-violet-50" },
  AddCourse: { icon: BookOpen, color: "text-primary", bg: "bg-primary/10" },
  AssignLecturer: { icon: UserCog, color: "text-amber-600", bg: "bg-amber-50" },
  AddStudent: { icon: Users, color: "text-cyan-600", bg: "bg-cyan-50" },
  UpdateProfile: {
    icon: UserCog,
    color: "text-muted-foreground",
    bg: "bg-muted"
  },
  UpdateSettings: {
    icon: Settings,
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  AddTimetableEntry: {
    icon: Calendar,
    color: "text-primary",
    bg: "bg-primary/10"
  },
  DeleteTimetableEntry: {
    icon: Calendar,
    color: "text-destructive",
    bg: "bg-red-50"
  },
  UpdateTimetableEntry: {
    icon: Calendar,
    color: "text-blue-600",
    bg: "bg-blue-50"
  }
};
function formatTimestamp(ts) {
  return new Date(Number(ts)).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function relativeTime(ts) {
  const diff = Date.now() - Number(ts);
  const mins = Math.floor(diff / 6e4);
  const hours = Math.floor(diff / 36e5);
  const days = Math.floor(diff / 864e5);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}
function truncatePrincipal(p) {
  if (p.length <= 12) return p;
  return `${p.slice(0, 5)}…${p.slice(-5)}`;
}
function exportToCsv(rows) {
  const headers = [
    "ID",
    "Date/Time",
    "Actor Name",
    "Actor Principal",
    "Action",
    "Resource Type",
    "Resource ID",
    "Details",
    "Old Value",
    "New Value"
  ];
  const escapeCell = (v) => v === null ? "" : `"${v.replace(/"/g, '""')}"`;
  const lines = [
    headers.join(","),
    ...rows.map(
      (r) => [
        r.id.toString(),
        formatTimestamp(r.timestamp),
        r.actorName,
        r.actorPrincipal,
        r.actionType,
        r.resourceType,
        r.resourceId,
        r.details,
        r.oldValue ?? "",
        r.newValue ?? ""
      ].map(escapeCell).join(",")
    )
  ];
  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit-logs-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
function SummaryStats() {
  const emptyFilter = {
    fromTime: null,
    toTime: null,
    actorName: null,
    actionType: null,
    resourceType: null
  };
  const { data: allLogs = [] } = useAuditLogs(emptyFilter, 1, 1e3);
  const now = Date.now();
  const todayStart = BigInt((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0));
  const weekStart = BigInt(now - 7 * 24 * 3600 * 1e3);
  const todayCount = allLogs.filter((l) => l.timestamp >= todayStart).length;
  const weekCount = allLogs.filter((l) => l.timestamp >= weekStart).length;
  const actorCounts = {};
  for (const l of allLogs) {
    actorCounts[l.actorName] = (actorCounts[l.actorName] ?? 0) + 1;
  }
  const topActor = Object.entries(actorCounts).sort((a, b) => b[1] - a[1])[0];
  const stats = [
    {
      label: "Actions Today",
      value: todayCount,
      icon: Activity,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: "This Week",
      value: weekCount,
      icon: Calendar,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      label: "Total Logged",
      value: allLogs.length,
      icon: ClipboardCheck,
      color: "text-violet-600",
      bg: "bg-violet-50"
    },
    {
      label: topActor ? topActor[0].split(" ").slice(-1)[0] : "—",
      value: topActor ? topActor[1] : 0,
      icon: Shield,
      color: "text-amber-600",
      bg: "bg-amber-50",
      sublabel: "Most Active"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: stats.map((s, i) => {
    const Icon = s.icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        "data-ocid": `audit_logs.stat.${i + 1}`,
        className: "border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex h-9 w-9 items-center justify-center rounded-lg ${s.bg} shrink-0`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-4 w-4 ${s.color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            s.sublabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide leading-none mb-0.5", children: s.sublabel }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground leading-none", children: s.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: s.label })
          ] })
        ] })
      },
      s.label
    );
  }) });
}
function AdminAuditLogsPage() {
  const [search, setSearch] = reactExports.useState("");
  const [filterAction, setFilterAction] = reactExports.useState(
    "all"
  );
  const [filterResource, setFilterResource] = reactExports.useState("all");
  const [fromDate, setFromDate] = reactExports.useState("");
  const [toDate, setToDate] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const filter = reactExports.useMemo(
    () => ({
      fromTime: fromDate ? BigInt(new Date(fromDate).getTime()) : null,
      toTime: toDate ? BigInt((/* @__PURE__ */ new Date(`${toDate}T23:59:59`)).getTime()) : null,
      actorName: search.trim() || null,
      actionType: filterAction === "all" ? null : filterAction,
      resourceType: filterResource === "all" ? null : filterResource
    }),
    [fromDate, toDate, search, filterAction, filterResource]
  );
  const { data: logs = [], isLoading } = useAuditLogs(filter, page, PAGE_SIZE);
  const { data: totalCount = 0 } = useAuditLogCount(filter);
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const { data: allForExport = [] } = useAuditLogs(filter, 1, 1e3);
  function handleFilterChange() {
    setPage(1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Audit Logs",
      subtitle: "Activity trail for all system actions",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "h-8 gap-1.5 text-xs",
          onClick: () => exportToCsv(allForExport),
          "data-ocid": "audit_logs.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
            "Export CSV"
          ]
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "audit_logs.page", className: "max-w-6xl mx-auto space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryStats, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 lg:col-span-1 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Actor / Principal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Name or principal ID…",
                  value: search,
                  onChange: (e) => {
                    setSearch(e.target.value);
                    handleFilterChange();
                  },
                  className: "pl-8 h-9 text-sm",
                  "data-ocid": "audit_logs.search_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Action Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: filterAction,
                onValueChange: (v) => {
                  setFilterAction(v);
                  handleFilterChange();
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9 text-sm",
                      "data-ocid": "audit_logs.action_filter",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ACTION_TYPES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a.value, children: a.label }, a.value)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Resource Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: filterResource,
                onValueChange: (v) => {
                  setFilterResource(v);
                  handleFilterChange();
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9 text-sm",
                      "data-ocid": "audit_logs.resource_filter",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: RESOURCE_TYPES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r.value, children: r.label }, r.value)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Date Range" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: fromDate,
                  onChange: (e) => {
                    setFromDate(e.target.value);
                    handleFilterChange();
                  },
                  className: "h-9 text-xs",
                  "data-ocid": "audit_logs.from_date_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: toDate,
                  onChange: (e) => {
                    setToDate(e.target.value);
                    handleFilterChange();
                  },
                  className: "h-9 text-xs",
                  "data-ocid": "audit_logs.to_date_input"
                }
              )
            ] })
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "px-5 py-3.5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-primary" }),
              "Activity Log"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              totalCount,
              " ",
              totalCount === 1 ? "entry" : "entries",
              totalPages > 1 && ` · Page ${page} of ${totalPages}`
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "audit_logs.loading_state",
              className: "p-5 space-y-3",
              children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, i))
            }
          ) : logs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "audit_logs.empty_state",
              className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-5 w-5 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-medium text-foreground", children: "No logs found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs", children: "No activity matches your current filters. Try adjusting the date range, actor name, or action type." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground", children: "Date/Time" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground", children: "Actor" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground", children: "Action" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground", children: "Resource" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground", children: "Details" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground hidden lg:table-cell", children: "Old Value" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground hidden lg:table-cell", children: "New Value" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: logs.map((log, idx) => {
                const style = ACTION_STYLE[log.actionType];
                const Icon = style.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    "data-ocid": `audit_logs.item.${idx + 1}`,
                    className: "hover:bg-muted/20 transition-colors",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 whitespace-nowrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: formatTimestamp(log.timestamp) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: relativeTime(log.timestamp) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: log.actorName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono", children: truncatePrincipal(log.actorPrincipal) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `flex h-6 w-6 items-center justify-center rounded ${style.bg} shrink-0`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-3 w-3 ${style.color}` })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-[10px] px-1.5 py-0 h-5",
                            children: log.actionType
                          }
                        )
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 whitespace-nowrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "secondary",
                            className: "text-[10px] px-1.5 py-0 h-5",
                            children: log.resourceType
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono mt-0.5", children: log.resourceId })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[220px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground line-clamp-2", children: log.details }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[140px] hidden lg:table-cell", children: log.oldValue ? /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-[10px] bg-muted px-1 py-0.5 rounded text-muted-foreground block truncate", children: log.oldValue }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/40", children: "—" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[140px] hidden lg:table-cell", children: log.newValue ? /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-[10px] bg-muted px-1 py-0.5 rounded text-muted-foreground block truncate", children: log.newValue }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/40", children: "—" }) })
                    ]
                  },
                  log.id.toString()
                );
              }) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: logs.map((log, idx) => {
              const style = ACTION_STYLE[log.actionType];
              const Icon = style.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `audit_logs.item.${idx + 1}`,
                  className: "flex items-start gap-3 px-4 py-3.5 hover:bg-muted/20 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `flex h-8 w-8 items-center justify-center rounded-lg ${style.bg} shrink-0 mt-0.5`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-3.5 w-3.5 ${style.color}` })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: log.actorName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-[10px] px-1 py-0 h-4",
                            children: log.actionType
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: log.details }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground/60", children: [
                        log.resourceType,
                        " · ",
                        log.resourceId,
                        " ·",
                        " ",
                        relativeTime(log.timestamp)
                      ] })
                    ] })
                  ]
                },
                log.id.toString()
              );
            }) }),
            totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3.5 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                "Showing ",
                (page - 1) * PAGE_SIZE + 1,
                "–",
                Math.min(page * PAGE_SIZE, totalCount),
                " of ",
                totalCount
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 px-2",
                    disabled: page <= 1,
                    onClick: () => setPage((p) => Math.max(1, p - 1)),
                    "data-ocid": "audit_logs.pagination_prev",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-1", children: [
                  page,
                  " / ",
                  totalPages
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 px-2",
                    disabled: page >= totalPages,
                    onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                    "data-ocid": "audit_logs.pagination_next",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" })
                  }
                )
              ] })
            ] })
          ] }) })
        ] })
      ] })
    }
  );
}
export {
  AdminAuditLogsPage as default
};
