import { Skeleton } from "@/components/ui/skeleton";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { AuthGuard } from "./components/AuthGuard";
import { DEMO_MODE } from "./demo-config";

// Lazy-loaded pages
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DemoSignupPage = lazy(() => import("./pages/DemoSignupPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const AttendancePage = lazy(() => import("./pages/AttendancePage"));
const AttendanceSessionPage = lazy(
  () => import("./pages/AttendanceSessionPage"),
);
const RecordsPage = lazy(() => import("./pages/RecordsPage"));
const StudentRecordPage = lazy(() => import("./pages/StudentRecordPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const TimetablePage = lazy(() => import("./pages/TimetablePage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const AdminSettingsPage = lazy(() => import("./pages/AdminSettingsPage"));
const AdminAuditLogsPage = lazy(() => import("./pages/AdminAuditLogsPage"));

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-96" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Public routes
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <SuspenseWrapper>
      <LoginPage />
    </SuspenseWrapper>
  ),
});

const demoSignupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/demo-signup",
  component: () =>
    DEMO_MODE ? (
      <SuspenseWrapper>
        <DemoSignupPage />
      </SuspenseWrapper>
    ) : (
      <Navigate to="/login" />
    ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" />,
});

// Protected routes
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <DashboardPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const attendanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/attendance",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <AttendancePage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const attendanceSessionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/attendance/$sessionId",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <AttendanceSessionPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const recordsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/records",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <RecordsPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const studentRecordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/records/$studentId",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <StudentRecordPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <ProfilePage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const timetableRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/timetable",
  component: () => (
    <AuthGuard>
      <SuspenseWrapper>
        <TimetablePage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <AuthGuard requireAdmin>
      <SuspenseWrapper>
        <AdminPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/settings",
  component: () => (
    <AuthGuard requireAdmin>
      <SuspenseWrapper>
        <AdminSettingsPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const adminAuditLogsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/audit-logs",
  component: () => (
    <AuthGuard requireAdmin>
      <SuspenseWrapper>
        <AdminAuditLogsPage />
      </SuspenseWrapper>
    </AuthGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  demoSignupRoute,
  dashboardRoute,
  attendanceRoute,
  attendanceSessionRoute,
  recordsRoute,
  studentRecordRoute,
  profileRoute,
  timetableRoute,
  adminRoute,
  adminSettingsRoute,
  adminAuditLogsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
