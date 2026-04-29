import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Navigate, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Shield,
  Users,
} from "lucide-react";
import { DEMO_MODE } from "../demo-config";
import { useAuth } from "../hooks/use-auth";
import { useCollegeProfile } from "../hooks/use-backend";

const FEATURES = [
  {
    icon: ClipboardCheck,
    title: "Smart Attendance",
    description: "Mark present, absent, late, leave, or short with one click",
  },
  {
    icon: BookOpen,
    title: "Multi-Subject",
    description: "Manage all your courses and programs from one dashboard",
  },
  {
    icon: Users,
    title: "Student Records",
    description:
      "Complete attendance history with automatic percentage tracking",
  },
  {
    icon: BarChart3,
    title: "Detailed Reports",
    description: "Export to PDF, Excel, and print-ready formats",
  },
] as const;

export default function LoginPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const { data: collegeProfile } = useCollegeProfile();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div
      data-ocid="login.page"
      className="min-h-screen bg-background flex flex-col"
    >
      {/* Top institutional stripe */}
      <div className="bg-primary px-4 py-2 flex items-center justify-center gap-2">
        <GraduationCap className="h-4 w-4 text-primary-foreground" />
        <span className="font-display text-sm font-semibold text-primary-foreground">
          {collegeProfile?.name ?? "College Attendance Register"}
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Branding + Features */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-elevated">
                  {collegeProfile?.logo ? (
                    <img
                      src={collegeProfile.logo.getDirectURL()}
                      alt="College Logo"
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                  ) : (
                    <GraduationCap className="h-7 w-7" />
                  )}
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
                    Attendance Register
                  </h1>
                  <p className="text-sm text-muted-foreground font-body">
                    {collegeProfile?.name ?? "Higher Education Management"}
                  </p>
                </div>
              </div>

              <p className="font-body text-muted-foreground leading-relaxed">
                A premium digital attendance management system designed for
                colleges, lecturers, and institutions. Traditional register
                precision with modern intelligence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-muted/40 border border-border"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold font-display text-foreground">
                        {feature.title}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Login Card */}
          <div className="space-y-3">
            {/* Demo Mode Active Notice */}
            {DEMO_MODE && (
              <div
                data-ocid="login.demo_notice"
                className="flex items-center gap-2.5 rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3"
              >
                <FlaskConical className="h-4 w-4 text-yellow-600 shrink-0" />
                <p className="text-xs text-yellow-800">
                  <span className="font-semibold">Demo Mode Active</span> — Try
                  the app without Internet Identity
                </p>
              </div>
            )}

            <Card
              data-ocid="login.card"
              className="shadow-elevated border-border"
            >
              <CardContent className="p-8 space-y-6">
                <div className="space-y-1.5 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Welcome Back
                  </h2>
                  <p className="text-sm text-muted-foreground font-body">
                    Sign in to access your attendance register
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button
                    className="w-full h-11 font-display font-medium text-sm"
                    onClick={login}
                    disabled={isInitializing || isLoggingIn}
                    data-ocid="login.submit_button"
                  >
                    {isLoggingIn ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Authenticating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Sign in with Internet Identity
                      </span>
                    )}
                  </Button>

                  {DEMO_MODE && (
                    <Button
                      variant="outline"
                      className="w-full h-11 font-display font-medium text-sm border-yellow-300 text-yellow-800 hover:bg-yellow-50 hover:border-yellow-400"
                      onClick={() => void navigate({ to: "/demo-signup" })}
                      data-ocid="login.demo_button"
                    >
                      <span className="flex items-center gap-2">
                        <FlaskConical className="h-4 w-4" />
                        Try Demo Account →
                      </span>
                    </Button>
                  )}

                  <p className="text-xs text-center text-muted-foreground font-body leading-relaxed">
                    Secure, passwordless authentication powered by the Internet
                    Computer. Your identity is cryptographically secured.
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-center">
                    Roles Supported
                  </p>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    {["Administrator", "Lecturer", "Staff"].map((role) => (
                      <span
                        key={role}
                        className="text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full font-body"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <p className="text-xs text-center text-muted-foreground">
              © {new Date().getFullYear()}. Built with{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
