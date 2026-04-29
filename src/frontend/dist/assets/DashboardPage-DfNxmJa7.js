import { u as useAuth, b as useActor, r as reactExports, j as jsxRuntimeExports, L as Link, S as Skeleton, d as createActor } from "./index-DMQ0BQf-.js";
import { U as User, B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, a as CardContent, B as Button, b as CardHeader, d as CardTitle, G as GraduationCap } from "./graduation-cap-nfkr07iq.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { u as useAppStore, L as Layout, C as Calendar } from "./Layout-CQeavRj2.js";
import { a as usePrograms, b as useCourses, c as useMyProfile, u as useCollegeProfile, B as BookOpen, C as ClipboardCheck } from "./use-backend-BrkdvG-h.js";
import { L as Layers } from "./layers-BMEO8xof.js";
import { T as TriangleAlert } from "./triangle-alert-g3otqbCD.js";
import { U as Users } from "./users-B57SjScM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode);
function GreetingBanner({
  name,
  designation,
  department,
  loading
}) {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-elevated px-6 py-5 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-6 w-6" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-64 mb-1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-bold text-foreground", children: [
        greeting,
        ", ",
        name ?? "Lecturer",
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        designation && department ? `${designation} · ${department}` : designation ?? department ?? "Lecturer",
        " · ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: today })
      ] })
    ] }) })
  ] });
}
function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  bg,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bg}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-5 w-5 ${accent}` })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: label }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-10 mt-0.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: value })
    ] })
  ] }) });
}
function ClassCard({
  programName,
  sectionName,
  courseName,
  studentCount,
  index,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border-border shadow-subtle hover:shadow-elevated transition-smooth cursor-pointer group",
      "data-ocid": `dashboard.class_card.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs shrink-0", children: sectionName ?? "Section" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold text-foreground leading-tight mb-1 line-clamp-2", children: courseName ?? programName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: programName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" }),
            studentCount ?? "—",
            " students"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/attendance", onClick: onSelect, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "h-7 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-smooth",
              "data-ocid": `dashboard.class_card.mark_attendance_button.${index}`,
              children: [
                "Mark ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-3 w-3" })
              ]
            }
          ) })
        ] })
      ] })
    }
  );
}
function DashboardPage() {
  const { isAdmin } = useAuth();
  const { actor } = useActor(createActor);
  const { data: programs = [], isLoading: programsLoading } = usePrograms();
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: collegeProfile } = useCollegeProfile();
  const { setSelectedProgramId, setSelectedCourseId } = useAppStore();
  const [seeding, setSeeding] = reactExports.useState(false);
  const noDataYet = !programsLoading && !coursesLoading && programs.length === 0 && courses.length === 0;
  async function handleSeedData() {
    if (!actor) return;
    setSeeding(true);
    try {
      const result = await actor.seedSampleData();
      if (result.__kind__ === "ok") {
        ue.success("Demo data loaded! Refresh to see changes.");
        window.location.reload();
      } else {
        ue.error(`Failed: ${result.err}`);
      }
    } catch {
      ue.error("Failed to seed data. Please try again.");
    } finally {
      setSeeding(false);
    }
  }
  const todayStr = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Dashboard",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", "data-ocid": "dashboard.take_attendance_button", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-3.5 w-3.5 mr-1.5" }),
        "Take Attendance"
      ] }) }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "dashboard.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          GreetingBanner,
          {
            name: profile == null ? void 0 : profile.name,
            designation: profile == null ? void 0 : profile.designation,
            department: profile == null ? void 0 : profile.department,
            loading: profileLoading
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Programs",
              value: programs.length,
              icon: Layers,
              accent: "text-primary",
              bg: "bg-primary/10",
              loading: programsLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Courses",
              value: courses.length,
              icon: BookOpen,
              accent: "text-accent-foreground",
              bg: "bg-accent/20",
              loading: coursesLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Today",
              value: todayStr,
              icon: Calendar,
              accent: "text-secondary-foreground",
              bg: "bg-secondary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Profile",
              value: profile ? "Active" : "Set up",
              icon: User,
              accent: "text-foreground",
              bg: "bg-muted",
              loading: profileLoading
            }
          )
        ] }),
        isAdmin && noDataYet && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border-2 border-dashed border-primary/30 bg-primary/5 shadow-subtle",
            "data-ocid": "dashboard.seed_data_section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-6 w-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold text-foreground", children: "No data yet — set up demo content" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Load sample programs, sections, courses, and students to explore the system." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleSeedData,
                  disabled: seeding,
                  className: "shrink-0 gap-2",
                  "data-ocid": "dashboard.seed_data_button",
                  children: [
                    seeding ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-4 w-4" }),
                    seeding ? "Setting up..." : "Set up demo data"
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-subtle md:col-span-2",
            "data-ocid": "dashboard.classes_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4 text-primary" }),
                  "Programs & Courses"
                ] }),
                isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-7 text-xs gap-1",
                    children: [
                      "Manage ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                    ]
                  }
                ) })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: programsLoading || coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, i)) }) : programs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "dashboard.classes.empty_state",
                  className: "flex flex-col items-center gap-3 py-10 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-6 w-6 text-muted-foreground/50" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No programs configured" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: isAdmin ? "Go to Admin to add programs, sections and courses." : "Contact your administrator to set up classes." })
                    ] }),
                    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", children: "Go to Admin" }) })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: programs.slice(0, 8).map((program, idx) => {
                var _a;
                const programCourses = courses.slice(0, 2);
                const courseName = (_a = programCourses[idx % programCourses.length]) == null ? void 0 : _a.name;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ClassCard,
                  {
                    programName: program.name,
                    sectionName: `Year ${program.year}`,
                    courseName,
                    index: idx + 1,
                    programId: program.id,
                    onSelect: () => {
                      setSelectedProgramId(program.id);
                      if (programCourses[idx % programCourses.length]) {
                        setSelectedCourseId(
                          programCourses[idx % programCourses.length].id
                        );
                      }
                    }
                  },
                  program.id.toString()
                );
              }) }) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "border-border shadow-subtle",
              "data-ocid": "dashboard.courses_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                    "Courses"
                  ] }),
                  isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 text-xs gap-1",
                      children: [
                        "Manage ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                      ]
                    }
                  ) })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: coursesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-md" }, i)) }) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": "dashboard.courses.empty_state",
                    className: "flex flex-col items-center gap-2 py-6 text-center",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-7 w-7 text-muted-foreground/40" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No courses configured" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: courses.map((course, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": `dashboard.courses.item.${idx + 1}`,
                    className: "flex items-center gap-3 rounded-md border border-border px-3 py-2.5 hover:bg-muted/40 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs shrink-0", children: course.code }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground font-body truncate", children: course.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          course.creditHours.toString(),
                          " credit hours"
                        ] })
                      ] })
                    ]
                  },
                  course.id.toString()
                )) }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "border-border shadow-subtle",
              "data-ocid": "dashboard.quick_actions_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-4 w-4 text-primary" }),
                  "Quick Actions"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 space-y-2", children: [
                  {
                    label: "Take Today's Attendance",
                    path: "/attendance",
                    icon: ClipboardCheck,
                    primary: true
                  },
                  {
                    label: "View Records",
                    path: "/records",
                    icon: BookOpen,
                    primary: false
                  },
                  {
                    label: "Timetable",
                    path: "/timetable",
                    icon: Calendar,
                    primary: false
                  },
                  {
                    label: "My Profile",
                    path: "/profile",
                    icon: User,
                    primary: false
                  },
                  ...isAdmin ? [
                    {
                      label: "Admin Panel",
                      path: "/admin",
                      icon: GraduationCap,
                      primary: false
                    }
                  ] : []
                ].map((action, idx) => {
                  const Icon = action.icon;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: action.path, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: action.primary ? "default" : "outline",
                      className: "w-full justify-start gap-2.5 h-10",
                      "data-ocid": `dashboard.quick_actions.item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
                        action.label
                      ]
                    }
                  ) }, action.path);
                }) })
              ]
            }
          )
        ] }),
        collegeProfile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border px-4 py-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: collegeProfile.name }),
            collegeProfile.address ? ` · ${collegeProfile.address}` : ""
          ] })
        ] })
      ] })
    }
  );
}
export {
  DashboardPage as default
};
