import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckSquare,
  ClipboardCheck,
  Database,
  GraduationCap,
  Layers,
  RefreshCw,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useCollegeProfile,
  useCourses,
  useMyProfile,
  usePrograms,
} from "../hooks/use-backend";
import { useAppStore } from "../store";

function GreetingBanner({
  name,
  designation,
  department,
  loading,
}: {
  name?: string;
  designation?: string;
  department?: string;
  loading: boolean;
}) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="rounded-xl border border-border bg-card shadow-elevated px-6 py-5 flex items-center gap-4">
      <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <GraduationCap className="h-6 w-6" />
      </div>
      <div className="flex-1 min-w-0">
        {loading ? (
          <>
            <Skeleton className="h-6 w-64 mb-1.5" />
            <Skeleton className="h-4 w-40" />
          </>
        ) : (
          <>
            <h2 className="font-display text-lg font-bold text-foreground">
              {greeting}, {name ?? "Lecturer"} 👋
            </h2>
            <p className="text-sm text-muted-foreground">
              {designation && department
                ? `${designation} · ${department}`
                : (designation ?? department ?? "Lecturer")}
              {" · "}
              <span className="text-muted-foreground/70">{today}</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ElementType;
  accent: string;
  bg: string;
  loading?: boolean;
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  bg,
  loading,
}: StatCardProps) {
  return (
    <Card className="border-border shadow-subtle">
      <CardContent className="p-4 flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bg}`}
        >
          <Icon className={`h-5 w-5 ${accent}`} />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-body">{label}</p>
          {loading ? (
            <Skeleton className="h-5 w-10 mt-0.5" />
          ) : (
            <p className="font-display text-xl font-bold text-foreground">
              {value}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface ClassCardProps {
  programName: string;
  sectionName?: string;
  courseName?: string;
  studentCount?: number;
  index: number;
  programId: bigint;
  onSelect: () => void;
}

function ClassCard({
  programName,
  sectionName,
  courseName,
  studentCount,
  index,
  onSelect,
}: ClassCardProps) {
  return (
    <Card
      className="border-border shadow-subtle hover:shadow-elevated transition-smooth cursor-pointer group"
      data-ocid={`dashboard.class_card.${index}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <Badge variant="secondary" className="text-xs shrink-0">
            {sectionName ?? "Section"}
          </Badge>
        </div>
        <h3 className="font-display text-sm font-semibold text-foreground leading-tight mb-1 line-clamp-2">
          {courseName ?? programName}
        </h3>
        <p className="text-xs text-muted-foreground mb-3">{programName}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Users className="h-3 w-3" />
            {studentCount ?? "—"} students
          </span>
          <Link to="/attendance" onClick={onSelect}>
            <Button
              size="sm"
              className="h-7 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-smooth"
              data-ocid={`dashboard.class_card.mark_attendance_button.${index}`}
            >
              Mark <ClipboardCheck className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { isAdmin } = useAuth();
  const { actor } = useActor(createActor);
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: collegeProfile } = useCollegeProfile();
  const { setSelectedProgramId, setSelectedCourseId } = useAppStore();
  const [seeding, setSeeding] = useState(false);

  const noDataYet =
    !programsLoading &&
    !coursesLoading &&
    programs.length === 0 &&
    courses.length === 0;

  async function handleSeedData() {
    if (!actor) return;
    setSeeding(true);
    try {
      const result = await actor.seedSampleData();
      if (result.__kind__ === "ok") {
        toast.success("Demo data loaded! Refresh to see changes.");
        window.location.reload();
      } else {
        toast.error(`Failed: ${result.err}`);
      }
    } catch {
      toast.error("Failed to seed data. Please try again.");
    } finally {
      setSeeding(false);
    }
  }

  const todayStr = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <Layout
      title="Dashboard"
      actions={
        <Link to="/attendance">
          <Button size="sm" data-ocid="dashboard.take_attendance_button">
            <ClipboardCheck className="h-3.5 w-3.5 mr-1.5" />
            Take Attendance
          </Button>
        </Link>
      }
    >
      <div className="space-y-6" data-ocid="dashboard.page">
        {/* Personalized Greeting */}
        <GreetingBanner
          name={profile?.name}
          designation={profile?.designation}
          department={profile?.department}
          loading={profileLoading}
        />

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Programs"
            value={programs.length}
            icon={Layers}
            accent="text-primary"
            bg="bg-primary/10"
            loading={programsLoading}
          />
          <StatCard
            label="Courses"
            value={courses.length}
            icon={BookOpen}
            accent="text-accent-foreground"
            bg="bg-accent/20"
            loading={coursesLoading}
          />
          <StatCard
            label="Today"
            value={todayStr}
            icon={Calendar}
            accent="text-secondary-foreground"
            bg="bg-secondary"
          />
          <StatCard
            label="Profile"
            value={profile ? "Active" : "Set up"}
            icon={User}
            accent="text-foreground"
            bg="bg-muted"
            loading={profileLoading}
          />
        </div>

        {/* Seed Data banner — shown only when no data exists and user is admin */}
        {isAdmin && noDataYet && (
          <Card
            className="border-2 border-dashed border-primary/30 bg-primary/5 shadow-subtle"
            data-ocid="dashboard.seed_data_section"
          >
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground">
                  No data yet — set up demo content
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Load sample programs, sections, courses, and students to
                  explore the system.
                </p>
              </div>
              <Button
                onClick={handleSeedData}
                disabled={seeding}
                className="shrink-0 gap-2"
                data-ocid="dashboard.seed_data_button"
              >
                {seeding ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Database className="h-4 w-4" />
                )}
                {seeding ? "Setting up..." : "Set up demo data"}
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {/* My Classes */}
          <Card
            className="border-border shadow-subtle md:col-span-2"
            data-ocid="dashboard.classes_section"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-sm font-semibold flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  Programs &amp; Courses
                </CardTitle>
                {isAdmin && (
                  <Link to="/admin">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs gap-1"
                    >
                      Manage <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {programsLoading || coursesLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-36 rounded-xl" />
                  ))}
                </div>
              ) : programs.length === 0 ? (
                <div
                  data-ocid="dashboard.classes.empty_state"
                  className="flex flex-col items-center gap-3 py-10 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <BookOpen className="h-6 w-6 text-muted-foreground/50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      No programs configured
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {isAdmin
                        ? "Go to Admin to add programs, sections and courses."
                        : "Contact your administrator to set up classes."}
                    </p>
                  </div>
                  {isAdmin && (
                    <Link to="/admin">
                      <Button size="sm" variant="outline">
                        Go to Admin
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {programs.slice(0, 8).map((program, idx) => {
                    const programCourses = courses.slice(0, 2);
                    const courseName =
                      programCourses[idx % programCourses.length]?.name;
                    return (
                      <ClassCard
                        key={program.id.toString()}
                        programName={program.name}
                        sectionName={`Year ${program.year}`}
                        courseName={courseName}
                        index={idx + 1}
                        programId={program.id}
                        onSelect={() => {
                          setSelectedProgramId(program.id);
                          if (programCourses[idx % programCourses.length]) {
                            setSelectedCourseId(
                              programCourses[idx % programCourses.length].id,
                            );
                          }
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Courses Overview */}
          <Card
            className="border-border shadow-subtle"
            data-ocid="dashboard.courses_section"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-sm font-semibold flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  Courses
                </CardTitle>
                {isAdmin && (
                  <Link to="/admin">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs gap-1"
                    >
                      Manage <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {coursesLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-12 w-full rounded-md" />
                  ))}
                </div>
              ) : courses.length === 0 ? (
                <div
                  data-ocid="dashboard.courses.empty_state"
                  className="flex flex-col items-center gap-2 py-6 text-center"
                >
                  <AlertTriangle className="h-7 w-7 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">
                    No courses configured
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {courses.map((course, idx) => (
                    <div
                      key={course.id.toString()}
                      data-ocid={`dashboard.courses.item.${idx + 1}`}
                      className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5 hover:bg-muted/40 transition-smooth"
                    >
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {course.code}
                      </Badge>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground font-body truncate">
                          {course.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {course.creditHours.toString()} credit hours
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card
            className="border-border shadow-subtle"
            data-ocid="dashboard.quick_actions_section"
          >
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-sm font-semibold flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              {[
                {
                  label: "Take Today's Attendance",
                  path: "/attendance",
                  icon: ClipboardCheck,
                  primary: true,
                },
                {
                  label: "View Records",
                  path: "/records",
                  icon: BookOpen,
                  primary: false,
                },
                {
                  label: "Timetable",
                  path: "/timetable",
                  icon: Calendar,
                  primary: false,
                },
                {
                  label: "My Profile",
                  path: "/profile",
                  icon: User,
                  primary: false,
                },
                ...(isAdmin
                  ? [
                      {
                        label: "Admin Panel",
                        path: "/admin",
                        icon: GraduationCap,
                        primary: false,
                      },
                    ]
                  : []),
              ].map((action, idx) => {
                const Icon = action.icon;
                return (
                  <Link key={action.path} to={action.path}>
                    <Button
                      variant={action.primary ? "default" : "outline"}
                      className="w-full justify-start gap-2.5 h-10"
                      data-ocid={`dashboard.quick_actions.item.${idx + 1}`}
                    >
                      <Icon className="h-4 w-4" />
                      {action.label}
                    </Button>
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Institutional note */}
        {collegeProfile && (
          <div className="rounded-lg bg-muted/30 border border-border px-4 py-3 flex items-center gap-3">
            <GraduationCap className="h-4 w-4 text-muted-foreground shrink-0" />
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {collegeProfile.name}
              </span>
              {collegeProfile.address ? ` · ${collegeProfile.address}` : ""}
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
