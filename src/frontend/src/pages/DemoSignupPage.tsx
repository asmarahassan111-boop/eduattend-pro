import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navigate, useNavigate } from "@tanstack/react-router";
import { FlaskConical, GraduationCap, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { DEMO_MODE } from "../demo-config";
import { useAuth } from "../hooks/use-auth";
import type { DemoAccount } from "../types";

export default function DemoSignupPage() {
  const navigate = useNavigate();
  const { isAuthenticated, demoLogin } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "lecturer">("lecturer");
  const [loadSampleData, setLoadSampleData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!DEMO_MODE) return <Navigate to="/login" />;
  if (isAuthenticated) return <Navigate to="/dashboard" />;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setIsSubmitting(true);

    const account: DemoAccount = {
      id: `demo_${Date.now()}`,
      email: email.trim(),
      name: name.trim(),
      role,
      createdAt: Date.now(),
    };

    // Simulate brief loading
    setTimeout(() => {
      demoLogin(account);
      void navigate({ to: "/dashboard" });
    }, 600);
  }

  return (
    <div
      data-ocid="demo_signup.page"
      className="min-h-screen bg-background flex flex-col"
    >
      {/* Top institutional stripe */}
      <div className="bg-primary px-4 py-2 flex items-center justify-center gap-2">
        <GraduationCap className="h-4 w-4 text-primary-foreground" />
        <span className="font-display text-sm font-semibold text-primary-foreground">
          EduAttend Pro — Demo Mode
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          {/* Demo Mode Banner */}
          <div className="flex items-center justify-center gap-3 rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3">
            <FlaskConical className="h-5 w-5 text-yellow-600 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-yellow-800">
                DEMO MODE ACTIVE
              </p>
              <p className="text-xs text-yellow-700">
                No real data is stored. Session ends when you close the tab.
              </p>
            </div>
            <Badge className="ml-auto shrink-0 bg-yellow-400 text-yellow-900 hover:bg-yellow-400 border-0">
              DEMO
            </Badge>
          </div>

          <Card
            data-ocid="demo_signup.card"
            className="shadow-elevated border-border"
          >
            <CardContent className="p-8 space-y-6">
              <div className="space-y-1.5 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FlaskConical className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Create Demo Account
                </h2>
                <p className="text-sm text-muted-foreground font-body">
                  Explore the full app with a temporary demo session
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="demo-name"
                    className="font-display text-sm font-medium"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="demo-name"
                    type="text"
                    placeholder="Dr. Arjun Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    data-ocid="demo_signup.name_input"
                    className="h-10"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="demo-email"
                    className="font-display text-sm font-medium"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="demo-email"
                    type="email"
                    placeholder="lecturer@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-ocid="demo_signup.email_input"
                    className="h-10"
                  />
                </div>

                {/* Password (visual only) */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="demo-password"
                    className="font-display text-sm font-medium"
                  >
                    Password{" "}
                    <span className="text-xs text-muted-foreground font-normal">
                      (demo only — not validated)
                    </span>
                  </Label>
                  <Input
                    id="demo-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-ocid="demo_signup.password_input"
                    className="h-10"
                  />
                </div>

                {/* Role Toggle */}
                <div className="space-y-2">
                  <Label className="font-display text-sm font-medium">
                    Role
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole("lecturer")}
                      data-ocid="demo_signup.role_lecturer_toggle"
                      className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm font-medium transition-smooth ${
                        role === "lecturer"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      <User className="h-4 w-4" />
                      Lecturer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("admin")}
                      data-ocid="demo_signup.role_admin_toggle"
                      className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm font-medium transition-smooth ${
                        role === "admin"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Admin
                    </button>
                  </div>
                </div>

                {/* Load Sample Data */}
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="demo-sample-data"
                    checked={loadSampleData}
                    onCheckedChange={(checked) =>
                      setLoadSampleData(checked === true)
                    }
                    data-ocid="demo_signup.sample_data_checkbox"
                  />
                  <Label
                    htmlFor="demo-sample-data"
                    className="text-sm text-muted-foreground cursor-pointer"
                  >
                    Load sample data (students, courses, attendance records)
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 font-display font-medium text-sm"
                  disabled={isSubmitting || !name.trim() || !email.trim()}
                  data-ocid="demo_signup.submit_button"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Setting up demo...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <FlaskConical className="h-4 w-4" />
                      Start Demo Session
                    </span>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-xs text-center text-muted-foreground">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-primary hover:underline transition-smooth"
            >
              Sign in with Internet Identity
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
