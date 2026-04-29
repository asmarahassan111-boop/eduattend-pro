import { u as useAuth, a as useNavigate, j as jsxRuntimeExports, N as Navigate } from "./index-DMQ0BQf-.js";
import { G as GraduationCap, F as FlaskConical, C as Card, a as CardContent, B as Button } from "./graduation-cap-nfkr07iq.js";
import { u as useCollegeProfile, C as ClipboardCheck, B as BookOpen, S as Separator } from "./use-backend-BrkdvG-h.js";
import { U as Users } from "./users-B57SjScM.js";
import { C as ChartColumn } from "./chart-column-DfPgDGMf.js";
import { S as Shield } from "./shield-B7BD8xFv.js";
const FEATURES = [
  {
    icon: ClipboardCheck,
    title: "Smart Attendance",
    description: "Mark present, absent, late, leave, or short with one click"
  },
  {
    icon: BookOpen,
    title: "Multi-Subject",
    description: "Manage all your courses and programs from one dashboard"
  },
  {
    icon: Users,
    title: "Student Records",
    description: "Complete attendance history with automatic percentage tracking"
  },
  {
    icon: ChartColumn,
    title: "Detailed Reports",
    description: "Export to PDF, Excel, and print-ready formats"
  }
];
function LoginPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const { data: collegeProfile } = useCollegeProfile();
  const navigate = useNavigate();
  if (isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/dashboard" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "login.page",
      className: "min-h-screen bg-background flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-4 py-2 flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-4 w-4 text-primary-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold text-primary-foreground", children: (collegeProfile == null ? void 0 : collegeProfile.name) ?? "College Attendance Register" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-elevated", children: (collegeProfile == null ? void 0 : collegeProfile.logo) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: collegeProfile.logo.getDirectURL(),
                    alt: "College Logo",
                    className: "h-14 w-14 rounded-xl object-cover"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-7 w-7" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground leading-tight", children: "Attendance Register" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: (collegeProfile == null ? void 0 : collegeProfile.name) ?? "Higher Education Management" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground leading-relaxed", children: "A premium digital attendance management system designed for colleges, lecturers, and institutions. Traditional register precision with modern intelligence." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: FEATURES.map((feature) => {
              const Icon = feature.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2.5 p-3 rounded-lg bg-muted/40 border border-border",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold font-display text-foreground", children: feature.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mt-0.5", children: feature.description })
                    ] })
                  ]
                },
                feature.title
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "login.demo_notice",
                className: "flex items-center gap-2.5 rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-4 w-4 text-yellow-600 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-yellow-800", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Demo Mode Active" }),
                    " — Try the app without Internet Identity"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                "data-ocid": "login.card",
                className: "shadow-elevated border-border",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 space-y-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-6 w-6 text-primary" }) }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Welcome Back" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Sign in to access your attendance register" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        className: "w-full h-11 font-display font-medium text-sm",
                        onClick: login,
                        disabled: isInitializing || isLoggingIn,
                        "data-ocid": "login.submit_button",
                        children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" }),
                          "Authenticating..."
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4" }),
                          "Sign in with Internet Identity"
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "w-full h-11 font-display font-medium text-sm border-yellow-300 text-yellow-800 hover:bg-yellow-50 hover:border-yellow-400",
                        onClick: () => void navigate({ to: "/demo-signup" }),
                        "data-ocid": "login.demo_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-4 w-4" }),
                          "Try Demo Account →"
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground font-body leading-relaxed", children: "Secure, passwordless authentication powered by the Internet Computer. Your identity is cryptographically secured." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider text-center", children: "Roles Supported" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-3 flex-wrap", children: ["Administrator", "Lecturer", "Staff"].map((role) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full font-body",
                        children: role
                      },
                      role
                    )) })
                  ] })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center text-muted-foreground", children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              ". Built with",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary hover:underline",
                  children: "caffeine.ai"
                }
              )
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
export {
  LoginPage as default
};
