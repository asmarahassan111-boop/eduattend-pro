// Type re-exports for use-backend.ts to avoid circular imports
export type {
  CollegeProfile,
  LecturerProfile,
  TimetableEntry,
  ProgramId,
  SectionId,
  CourseId,
  StudentId,
  SessionId,
} from "../backend.d.ts";

// ─── Audit Log Types ──────────────────────────────────────────────────────────

export type AuditActionType =
  | "CreateSession"
  | "UpdateRecord"
  | "DeleteRecord"
  | "DeleteSession"
  | "AddProgram"
  | "AddSection"
  | "AddCourse"
  | "AssignLecturer"
  | "AddStudent"
  | "UpdateProfile"
  | "UpdateSettings"
  | "AddTimetableEntry"
  | "DeleteTimetableEntry"
  | "UpdateTimetableEntry";

export interface AuditLog {
  id: bigint;
  timestamp: bigint;
  actorPrincipal: string;
  actorName: string;
  actionType: AuditActionType;
  resourceType: string;
  resourceId: string;
  oldValue: string | null;
  newValue: string | null;
  details: string;
}

export interface AuditLogFilter {
  fromTime: bigint | null;
  toTime: bigint | null;
  actorName: string | null;
  actionType: AuditActionType | null;
  resourceType: string | null;
}

// ─── Extended Timetable Types ─────────────────────────────────────────────────

export interface TimetableEntryWithId {
  id: bigint;
  courseId: bigint;
  sectionId: bigint;
  programId: bigint;
  dayOfWeek: bigint;
  lectureNumber: bigint;
  startTime: string;
  endTime: string;
  room: string | null;
  notes: string | null;
  isBreak: boolean;
}

export interface AddTimetableEntryParams {
  courseId: bigint;
  sectionId: bigint;
  programId: bigint;
  dayOfWeek: bigint;
  lectureNumber: bigint;
  startTime: string;
  endTime: string;
  room: string | null;
  notes: string | null;
  isBreak: boolean;
}
