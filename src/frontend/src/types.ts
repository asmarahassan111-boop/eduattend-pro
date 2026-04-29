// Re-export backend types for convenience
export type {
  Program,
  Section,
  Course,
  Student,
  AttendanceSession,
  AttendanceRecord,
  AttendanceSummary,
  LecturerProfile,
  CollegeProfile,
  TimetableEntry,
  ProgramId,
  SectionId,
  CourseId,
  StudentId,
  SessionId,
  Result,
  Result_1,
  Result_2,
  Result_3,
  Result_4,
  Result_5,
  Timestamp,
} from "./backend.d.ts";

export { AttendanceStatus, UserRole } from "./backend";

export type DemoAccount = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "lecturer";
  createdAt: number;
};

export type NavItem = {
  label: string;
  path: string;
  icon: string;
  adminOnly?: boolean;
};

export type AttendanceStatusInfo = {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
};

export const ATTENDANCE_STATUS_CONFIG: Record<string, AttendanceStatusInfo> = {
  Present: {
    label: "Present",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
  },
  Absent: {
    label: "Absent",
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  Late: {
    label: "Late",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
  },
  Leave: {
    label: "Leave",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  Short: {
    label: "Short",
    color: "text-orange-700",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
  },
};
