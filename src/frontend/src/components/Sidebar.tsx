import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import { DEMO_MODE } from "../demo-config";
import { useAuth } from "../hooks/use-auth";
import { useCollegeProfile } from "../hooks/use-backend";
import { useAppStore } from "../store";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    adminOnly: false,
  },
  {
    label: "Take Attendance",
    path: "/attendance",
    icon: ClipboardCheck,
    adminOnly: false,
  },
  {
    label: "Records",
    path: "/records",
    icon: BookOpen,
    adminOnly: false,
  },
  {
    label: "Timetable",
    path: "/timetable",
    icon: Calendar,
    adminOnly: false,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: User,
    adminOnly: false,
  },
  {
    label: "Admin",
    path: "/admin",
    icon: Settings,
    adminOnly: true,
  },
  {
    label: "Audit Logs",
    path: "/admin/audit-logs",
    icon: ClipboardList,
    adminOnly: true,
  },
] as const;

export function Sidebar() {
  const location = useLocation();
  const { isAdmin, logout, principalText, isDemoActive, demoSession } =
    useAuth();
  const { data: collegeProfile } = useCollegeProfile();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  const visibleItems = NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin);

  // Display name: prefer demo session name, fallback to principal short form
  const displayName = isDemoActive
    ? (demoSession?.name ?? "Demo User")
    : principalText
      ? `${principalText.slice(0, 8)}...${principalText.slice(-4)}`
      : "Anonymous";

  const displayRole = isDemoActive
    ? demoSession?.role === "admin"
      ? "Administrator"
      : "Lecturer"
    : isAdmin
      ? "Administrator"
      : "Lecturer";

  const initials = isDemoActive
    ? (demoSession?.name.slice(0, 2).toUpperCase() ?? "DM")
    : principalText
      ? principalText.slice(0, 2).toUpperCase()
      : "U";

  return (
    <TooltipProvider delayDuration={300}>
      <aside
        data-ocid="sidebar"
        className={cn(
          "hidden md:flex flex-col h-screen sticky top-0 bg-card border-r border-border transition-smooth overflow-hidden",
          sidebarOpen ? "w-60" : "w-16",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-border min-h-[64px]">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shrink-0">
            {collegeProfile?.logo ? (
              <img
                src={collegeProfile.logo.getDirectURL()}
                alt="Logo"
                className="h-9 w-9 rounded-lg object-cover"
              />
            ) : (
              <GraduationCap className="h-5 w-5" />
            )}
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <p className="font-display text-sm font-semibold text-foreground truncate leading-tight">
                {collegeProfile?.name ?? "AttendanceReg"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {collegeProfile?.address ?? "Digital Register"}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-3 space-y-1 overflow-y-auto">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              location.pathname.startsWith(`${item.path}/`);

            const linkEl = (
              <Link
                key={item.path}
                to={item.path}
                data-ocid={`sidebar.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-smooth",
                  sidebarOpen ? "w-full" : "w-10 justify-center px-0",
                  isActive
                    ? "bg-primary text-primary-foreground font-medium shadow-subtle"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {sidebarOpen && <span className="font-body">{item.label}</span>}
                {sidebarOpen && item.adminOnly && (
                  <Badge
                    variant="secondary"
                    className="ml-auto text-xs px-1.5 py-0"
                  >
                    Admin
                  </Badge>
                )}
              </Link>
            );

            if (!sidebarOpen) {
              return (
                <Tooltip key={item.path}>
                  <TooltipTrigger asChild>{linkEl}</TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              );
            }

            return linkEl;
          })}
        </nav>

        <Separator />

        {/* Footer */}
        <div className="px-2 py-3 space-y-1">
          {sidebarOpen ? (
            <div className="flex items-center gap-2 rounded-md px-3 py-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold font-display shrink-0">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">
                  {displayName}
                </p>
                <div className="flex items-center gap-1.5">
                  <p className="text-xs text-muted-foreground">{displayRole}</p>
                  {DEMO_MODE && isDemoActive && (
                    <span
                      data-ocid="sidebar.demo_badge"
                      className="inline-flex items-center gap-0.5 rounded-full bg-yellow-100 px-1.5 py-0 text-[10px] font-bold text-yellow-800 border border-yellow-200"
                    >
                      <FlaskConical className="h-2.5 w-2.5" />
                      DEMO
                    </span>
                  )}
                </div>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    onClick={logout}
                    data-ocid="sidebar.logout_button"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Sign Out</TooltipContent>
              </Tooltip>
            </div>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-10 h-10 text-muted-foreground hover:text-destructive"
                  onClick={logout}
                  data-ocid="sidebar.logout_button"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Sign Out</TooltipContent>
            </Tooltip>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size={sidebarOpen ? "sm" : "icon"}
                className={cn(
                  "text-muted-foreground hover:text-foreground",
                  sidebarOpen ? "w-full justify-start gap-2" : "w-10 h-10",
                )}
                onClick={toggleSidebar}
                data-ocid="sidebar.toggle_button"
              >
                {sidebarOpen ? (
                  <>
                    <ChevronLeft className="h-4 w-4" />
                    <span className="text-sm">Collapse</span>
                  </>
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            {!sidebarOpen && (
              <TooltipContent side="right">Expand Sidebar</TooltipContent>
            )}
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  );
}

// ─── Mobile Bottom Nav ────────────────────────────────────────────────────────

export function BottomNav() {
  const location = useLocation();
  const { isAdmin } = useAuth();

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || isAdmin,
  ).slice(0, 5); // max 5 in bottom nav

  return (
    <nav
      data-ocid="bottom_nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border flex items-center justify-around px-2 pb-safe"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}
    >
      {visibleItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          location.pathname === item.path ||
          location.pathname.startsWith(`${item.path}/`);

        return (
          <Link
            key={item.path}
            to={item.path}
            data-ocid={`bottom_nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-2 rounded-md transition-smooth",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-tight">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
