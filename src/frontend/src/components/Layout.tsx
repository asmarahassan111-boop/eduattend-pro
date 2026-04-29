import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Bell, FlaskConical, GraduationCap, Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { DEMO_MODE } from "../demo-config";
import { useAuth } from "../hooks/use-auth";
import { useCollegeProfile } from "../hooks/use-backend";
import { useAppStore } from "../store";
import { BottomNav, Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function Layout({ children, title, subtitle, actions }: LayoutProps) {
  const { isAdmin, principalText, isDemoActive, demoSession } = useAuth();
  const { data: collegeProfile } = useCollegeProfile();
  const { sidebarOpen } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const initials = isDemoActive
    ? (demoSession?.name.slice(0, 2).toUpperCase() ?? "DM")
    : principalText
      ? principalText.slice(0, 2).toUpperCase()
      : "U";

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div
        className={cn(
          "flex flex-col flex-1 min-w-0 transition-smooth",
          sidebarOpen
            ? "md:max-w-[calc(100vw-240px)]"
            : "md:max-w-[calc(100vw-64px)]",
        )}
      >
        {/* Top Header */}
        <header
          data-ocid="header"
          className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle"
        >
          {/* Institutional stripe */}
          <div className="bg-primary px-4 py-1.5 flex items-center gap-3">
            <div className="flex items-center gap-2 text-primary-foreground">
              {collegeProfile?.logo ? (
                <img
                  src={collegeProfile.logo.getDirectURL()}
                  alt="College Logo"
                  className="h-5 w-5 rounded object-cover"
                />
              ) : (
                <GraduationCap className="h-4 w-4" />
              )}
              <span className="font-display text-sm font-semibold tracking-wide truncate">
                {collegeProfile?.name ?? "Digital Attendance Register"}
              </span>
            </div>

            {/* Demo Mode badge in header stripe */}
            {DEMO_MODE && isDemoActive && (
              <div
                data-ocid="header.demo_badge"
                className="flex items-center gap-1 rounded-full bg-yellow-400 px-2 py-0.5"
              >
                <FlaskConical className="h-3 w-3 text-yellow-900" />
                <span className="text-xs font-bold text-yellow-900 leading-none">
                  DEMO
                </span>
              </div>
            )}

            <div className="ml-auto hidden sm:flex items-center gap-2 text-primary-foreground/70 text-xs">
              <span>{collegeProfile?.address ?? ""}</span>
            </div>
          </div>

          {/* Nav bar */}
          <div className="flex items-center gap-3 px-4 py-2.5">
            {/* Mobile menu trigger */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-8 w-8"
                  data-ocid="header.mobile_menu_button"
                >
                  {mobileMenuOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-60">
                <Sidebar />
              </SheetContent>
            </Sheet>

            {/* Page title */}
            {title && (
              <div className="flex-1 min-w-0">
                <h1 className="font-display text-base font-semibold text-foreground truncate leading-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-muted-foreground truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            )}

            <div className="ml-auto flex items-center gap-2">
              {actions}

              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground"
                data-ocid="header.notifications_button"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
              </Button>

              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold font-display">
                  {initials}
                </div>
                {isAdmin && (
                  <Badge
                    variant="secondary"
                    className="text-xs px-1.5 py-0 hidden sm:inline-flex"
                  >
                    Admin
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6 overflow-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="hidden md:block bg-muted/40 border-t border-border px-6 py-3">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
