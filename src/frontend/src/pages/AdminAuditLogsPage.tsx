import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Activity,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  Search,
  Settings,
  Shield,
  UserCog,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { useAuditLogCount, useAuditLogs } from "../hooks/use-backend";
import type { AuditActionType, AuditLogFilter } from "../hooks/use-backend";

// ─── Types & Config ───────────────────────────────────────────────────────────

const PAGE_SIZE = 50;

const RESOURCE_TYPES = [
  { value: "all", label: "All Resources" },
  { value: "Attendance", label: "Attendance" },
  { value: "Timetable", label: "Timetable" },
  { value: "Academic", label: "Academic" },
  { value: "Profile", label: "Profile" },
  { value: "Settings", label: "Settings" },
];

const ACTION_TYPES: { value: AuditActionType | "all"; label: string }[] = [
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
  { value: "UpdateTimetableEntry", label: "Update Timetable Entry" },
];

const ACTION_STYLE: Record<
  AuditActionType,
  { icon: React.ElementType; color: string; bg: string }
> = {
  CreateSession: {
    icon: ClipboardCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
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
    bg: "bg-muted",
  },
  UpdateSettings: {
    icon: Settings,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  AddTimetableEntry: {
    icon: Calendar,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  DeleteTimetableEntry: {
    icon: Calendar,
    color: "text-destructive",
    bg: "bg-red-50",
  },
  UpdateTimetableEntry: {
    icon: Calendar,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
};

function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts)).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function relativeTime(ts: bigint): string {
  const diff = Date.now() - Number(ts);
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

function truncatePrincipal(p: string): string {
  if (p.length <= 12) return p;
  return `${p.slice(0, 5)}…${p.slice(-5)}`;
}

// ─── CSV Export ───────────────────────────────────────────────────────────────

function exportToCsv(
  rows: Array<{
    id: bigint;
    timestamp: bigint;
    actorName: string;
    actorPrincipal: string;
    actionType: string;
    resourceType: string;
    resourceId: string;
    details: string;
    oldValue: string | null;
    newValue: string | null;
  }>,
) {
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
    "New Value",
  ];
  const escapeCell = (v: string | null) =>
    v === null ? "" : `"${v.replace(/"/g, '""')}"`;
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [
        r.id.toString(),
        formatTimestamp(r.timestamp),
        r.actorName,
        r.actorPrincipal,
        r.actionType,
        r.resourceType,
        r.resourceId,
        r.details,
        r.oldValue ?? "",
        r.newValue ?? "",
      ]
        .map(escapeCell)
        .join(","),
    ),
  ];
  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit-logs-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Summary Stats ────────────────────────────────────────────────────────────

function SummaryStats() {
  // Use empty filter to get all data for summary
  const emptyFilter: AuditLogFilter = {
    fromTime: null,
    toTime: null,
    actorName: null,
    actionType: null,
    resourceType: null,
  };
  const { data: allLogs = [] } = useAuditLogs(emptyFilter, 1, 1000);

  const now = Date.now();
  const todayStart = BigInt(new Date().setHours(0, 0, 0, 0));
  const weekStart = BigInt(now - 7 * 24 * 3600 * 1000);

  const todayCount = allLogs.filter((l) => l.timestamp >= todayStart).length;
  const weekCount = allLogs.filter((l) => l.timestamp >= weekStart).length;

  // Most active user
  const actorCounts: Record<string, number> = {};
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
      bg: "bg-primary/10",
    },
    {
      label: "This Week",
      value: weekCount,
      icon: Calendar,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Total Logged",
      value: allLogs.length,
      icon: ClipboardCheck,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      label: topActor ? topActor[0].split(" ").slice(-1)[0] : "—",
      value: topActor ? topActor[1] : 0,
      icon: Shield,
      color: "text-amber-600",
      bg: "bg-amber-50",
      sublabel: "Most Active",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((s, i) => {
        const Icon = s.icon;
        return (
          <Card
            key={s.label}
            data-ocid={`audit_logs.stat.${i + 1}`}
            className="border-border"
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.bg} shrink-0`}
              >
                <Icon className={`h-4 w-4 ${s.color}`} />
              </div>
              <div className="min-w-0">
                {s.sublabel && (
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide leading-none mb-0.5">
                    {s.sublabel}
                  </p>
                )}
                <p className="text-xl font-bold font-display text-foreground leading-none">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {s.label}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminAuditLogsPage() {
  const [search, setSearch] = useState("");
  const [filterAction, setFilterAction] = useState<AuditActionType | "all">(
    "all",
  );
  const [filterResource, setFilterResource] = useState<string>("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const filter: AuditLogFilter = useMemo(
    () => ({
      fromTime: fromDate ? BigInt(new Date(fromDate).getTime()) : null,
      toTime: toDate ? BigInt(new Date(`${toDate}T23:59:59`).getTime()) : null,
      actorName: search.trim() || null,
      actionType: filterAction === "all" ? null : filterAction,
      resourceType: filterResource === "all" ? null : filterResource,
    }),
    [fromDate, toDate, search, filterAction, filterResource],
  );

  const { data: logs = [], isLoading } = useAuditLogs(filter, page, PAGE_SIZE);
  const { data: totalCount = 0 } = useAuditLogCount(filter);
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  // For CSV export we fetch all matching rows (up to 1000)
  const { data: allForExport = [] } = useAuditLogs(filter, 1, 1000);

  function handleFilterChange() {
    setPage(1);
  }

  return (
    <Layout
      title="Audit Logs"
      subtitle="Activity trail for all system actions"
      actions={
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs"
          onClick={() => exportToCsv(allForExport)}
          data-ocid="audit_logs.export_button"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      }
    >
      <div data-ocid="audit_logs.page" className="max-w-6xl mx-auto space-y-5">
        {/* Summary Cards */}
        <SummaryStats />

        {/* Filters */}
        <Card className="border-border shadow-subtle">
          <CardContent className="p-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search */}
              <div className="sm:col-span-2 lg:col-span-1 space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Actor / Principal
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Name or principal ID…"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      handleFilterChange();
                    }}
                    className="pl-8 h-9 text-sm"
                    data-ocid="audit_logs.search_input"
                  />
                </div>
              </div>

              {/* Action type */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Action Type
                </Label>
                <Select
                  value={filterAction}
                  onValueChange={(v) => {
                    setFilterAction(v as AuditActionType | "all");
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger
                    className="h-9 text-sm"
                    data-ocid="audit_logs.action_filter"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ACTION_TYPES.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Resource type */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Resource Type
                </Label>
                <Select
                  value={filterResource}
                  onValueChange={(v) => {
                    setFilterResource(v);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger
                    className="h-9 text-sm"
                    data-ocid="audit_logs.resource_filter"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {RESOURCE_TYPES.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date range */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Date Range
                </Label>
                <div className="flex gap-1.5">
                  <Input
                    type="date"
                    value={fromDate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      handleFilterChange();
                    }}
                    className="h-9 text-xs"
                    data-ocid="audit_logs.from_date_input"
                  />
                  <Input
                    type="date"
                    value={toDate}
                    onChange={(e) => {
                      setToDate(e.target.value);
                      handleFilterChange();
                    }}
                    className="h-9 text-xs"
                    data-ocid="audit_logs.to_date_input"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="px-5 py-3.5 border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Activity Log
              </CardTitle>
              <span className="text-xs text-muted-foreground">
                {totalCount} {totalCount === 1 ? "entry" : "entries"}
                {totalPages > 1 && ` · Page ${page} of ${totalPages}`}
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div
                data-ocid="audit_logs.loading_state"
                className="p-5 space-y-3"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : logs.length === 0 ? (
              <div
                data-ocid="audit_logs.empty_state"
                className="flex flex-col items-center justify-center py-16 gap-3 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Search className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="font-display text-sm font-medium text-foreground">
                  No logs found
                </p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  No activity matches your current filters. Try adjusting the
                  date range, actor name, or action type.
                </p>
              </div>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/30 border-b border-border">
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                          Date/Time
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                          Actor
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                          Action
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                          Resource
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                          Details
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground hidden lg:table-cell">
                          Old Value
                        </th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground hidden lg:table-cell">
                          New Value
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {logs.map((log, idx) => {
                        const style = ACTION_STYLE[log.actionType];
                        const Icon = style.icon;
                        return (
                          <tr
                            key={log.id.toString()}
                            data-ocid={`audit_logs.item.${idx + 1}`}
                            className="hover:bg-muted/20 transition-colors"
                          >
                            <td className="px-4 py-3 whitespace-nowrap">
                              <p className="text-xs font-medium text-foreground">
                                {formatTimestamp(log.timestamp)}
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                {relativeTime(log.timestamp)}
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <p className="text-xs font-medium text-foreground">
                                {log.actorName}
                              </p>
                              <p className="text-[10px] text-muted-foreground font-mono">
                                {truncatePrincipal(log.actorPrincipal)}
                              </p>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`flex h-6 w-6 items-center justify-center rounded ${style.bg} shrink-0`}
                                >
                                  <Icon className={`h-3 w-3 ${style.color}`} />
                                </div>
                                <Badge
                                  variant="outline"
                                  className="text-[10px] px-1.5 py-0 h-5"
                                >
                                  {log.actionType}
                                </Badge>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <Badge
                                variant="secondary"
                                className="text-[10px] px-1.5 py-0 h-5"
                              >
                                {log.resourceType}
                              </Badge>
                              <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                                {log.resourceId}
                              </p>
                            </td>
                            <td className="px-4 py-3 max-w-[220px]">
                              <p className="text-xs text-foreground line-clamp-2">
                                {log.details}
                              </p>
                            </td>
                            <td className="px-4 py-3 max-w-[140px] hidden lg:table-cell">
                              {log.oldValue ? (
                                <code className="text-[10px] bg-muted px-1 py-0.5 rounded text-muted-foreground block truncate">
                                  {log.oldValue}
                                </code>
                              ) : (
                                <span className="text-[10px] text-muted-foreground/40">
                                  —
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 max-w-[140px] hidden lg:table-cell">
                              {log.newValue ? (
                                <code className="text-[10px] bg-muted px-1 py-0.5 rounded text-muted-foreground block truncate">
                                  {log.newValue}
                                </code>
                              ) : (
                                <span className="text-[10px] text-muted-foreground/40">
                                  —
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile card list */}
                <div className="md:hidden divide-y divide-border">
                  {logs.map((log, idx) => {
                    const style = ACTION_STYLE[log.actionType];
                    const Icon = style.icon;
                    return (
                      <div
                        key={log.id.toString()}
                        data-ocid={`audit_logs.item.${idx + 1}`}
                        className="flex items-start gap-3 px-4 py-3.5 hover:bg-muted/20 transition-colors"
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.bg} shrink-0 mt-0.5`}
                        >
                          <Icon className={`h-3.5 w-3.5 ${style.color}`} />
                        </div>
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-semibold text-foreground">
                              {log.actorName}
                            </span>
                            <Badge
                              variant="outline"
                              className="text-[10px] px-1 py-0 h-4"
                            >
                              {log.actionType}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">
                            {log.details}
                          </p>
                          <p className="text-[10px] text-muted-foreground/60">
                            {log.resourceType} · {log.resourceId} ·{" "}
                            {relativeTime(log.timestamp)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      Showing {(page - 1) * PAGE_SIZE + 1}–
                      {Math.min(page * PAGE_SIZE, totalCount)} of {totalCount}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        data-ocid="audit_logs.pagination_prev"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </Button>
                      <span className="text-xs text-muted-foreground px-1">
                        {page} / {totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2"
                        disabled={page >= totalPages}
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        data-ocid="audit_logs.pagination_next"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
