import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface AuditLog {
    id: bigint;
    oldValue?: string;
    actorName: string;
    resourceId: string;
    newValue?: string;
    actionType: AuditActionType;
    resourceType: string;
    timestamp: Timestamp;
    details: string;
    actorPrincipal: Principal;
}
export interface TimetableEntry {
    id: bigint;
    startTime: string;
    endTime: string;
    dayOfWeek: bigint;
    room?: string;
    isBreak: boolean;
    lectureNumber: bigint;
    sectionId: SectionId;
    notes?: string;
    programId: ProgramId;
    courseId: CourseId;
    lecturerPrincipal: Principal;
}
export type Result_5 = {
    __kind__: "ok";
    ok: SectionId;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface CollegeProfile {
    logo?: ExternalBlob;
    name: string;
    accentColor: string;
    address: string;
}
export type Result_4 = {
    __kind__: "ok";
    ok: StudentId;
} | {
    __kind__: "err";
    err: string;
};
export interface Course {
    id: CourseId;
    creditHours: bigint;
    code: string;
    name: string;
}
export type ProgramId = bigint;
export interface Program {
    id: ProgramId;
    name: string;
    year: bigint;
    department: string;
}
export type CourseId = bigint;
export type Result_7 = {
    __kind__: "ok";
    ok: CourseId;
} | {
    __kind__: "err";
    err: string;
};
export interface AttendanceRecord {
    status: AttendanceStatus;
    studentId: StudentId;
    leaveReason?: string;
    timestamp: Timestamp;
    sessionId: SessionId;
    remarks?: string;
}
export interface Student {
    id: StudentId;
    name: string;
    email?: string;
    sectionId: SectionId;
    rollNumber: string;
    programId: ProgramId;
}
export type Result_6 = {
    __kind__: "ok";
    ok: ProgramId;
} | {
    __kind__: "err";
    err: string;
};
export interface AuditLogFilter {
    actionType?: AuditActionType;
    toTime?: Timestamp;
    resourceType?: string;
    fromTime?: Timestamp;
    actorPrincipal?: Principal;
}
export type SessionId = bigint;
export interface AttendanceSummary {
    total: bigint;
    present: bigint;
    late: bigint;
    leave: bigint;
    short: bigint;
    absent: bigint;
    percentage: number;
}
export type StudentId = bigint;
export type Result = {
    __kind__: "ok";
    ok: TimetableEntry;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: SessionId;
} | {
    __kind__: "err";
    err: string;
};
export interface AttendanceSession {
    id: SessionId;
    date: bigint;
    lectureNumber: bigint;
    sectionId: SectionId;
    programId: ProgramId;
    courseId: CourseId;
    lecturerPrincipal: Principal;
}
export interface CourseAssignment {
    sectionId: SectionId;
    programId: ProgramId;
    courseId: CourseId;
    lecturerPrincipal: Principal;
}
export interface Section {
    id: SectionId;
    name: string;
    programId: ProgramId;
}
export interface LecturerProfile {
    contactInfo?: string;
    assignedCourseIds: Array<CourseId>;
    name: string;
    designation: string;
    department: string;
    profilePicture?: ExternalBlob;
    principalId: Principal;
}
export type SectionId = bigint;
export enum AttendanceStatus {
    Leave = "Leave",
    Present = "Present",
    Short = "Short",
    Late = "Late",
    Absent = "Absent"
}
export enum AuditActionType {
    UpdateProfile = "UpdateProfile",
    AddStudent = "AddStudent",
    AddCourse = "AddCourse",
    DeleteRecord = "DeleteRecord",
    AssignLecturer = "AssignLecturer",
    DeleteSession = "DeleteSession",
    UpdateTimetableEntry = "UpdateTimetableEntry",
    AddProgram = "AddProgram",
    UpdateSettings = "UpdateSettings",
    AddTimetableEntry = "AddTimetableEntry",
    AddSection = "AddSection",
    CreateSession = "CreateSession",
    UpdateRecord = "UpdateRecord",
    DeleteTimetableEntry = "DeleteTimetableEntry"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCourse(name: string, code: string, creditHours: bigint): Promise<Result_7>;
    addProgram(name: string, year: bigint, department: string): Promise<Result_6>;
    addSection(programId: ProgramId, name: string): Promise<Result_5>;
    addStudent(name: string, rollNumber: string, programId: ProgramId, sectionId: SectionId, email: string | null): Promise<Result_4>;
    addTimetableEntry(entry: TimetableEntry): Promise<Result_1>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignLecturerToCourse(lecturerPrincipal: Principal, courseId: CourseId, programId: ProgramId, sectionId: SectionId): Promise<Result_1>;
    createAttendanceSession(courseId: CourseId, programId: ProgramId, sectionId: SectionId, date: bigint, lectureNumber: bigint): Promise<Result_3>;
    createOrUpdateAttendanceRecord(sessionId: SessionId, studentId: StudentId, status: AttendanceStatus, leaveReason: string | null, remarks: string | null): Promise<Result_1>;
    deleteTimetableEntry(entryId: bigint): Promise<Result_1>;
    getAttendanceRecords(sessionId: SessionId): Promise<Array<AttendanceRecord>>;
    getAttendanceSession(courseId: CourseId, sectionId: SectionId, date: bigint): Promise<AttendanceSession | null>;
    getAuditLogCount(filter: AuditLogFilter): Promise<bigint>;
    getAuditLogs(filter: AuditLogFilter): Promise<Array<AuditLog>>;
    getCallerUserRole(): Promise<UserRole>;
    getCollegeProfile(): Promise<CollegeProfile | null>;
    getLecturerAssignments(lecturerPrincipal: Principal): Promise<Array<CourseAssignment>>;
    getMyProfile(): Promise<LecturerProfile | null>;
    getStudentAttendanceSummary(studentId: StudentId, courseId: CourseId): Promise<AttendanceSummary>;
    isCallerAdmin(): Promise<boolean>;
    listCourses(): Promise<Array<Course>>;
    listPrograms(): Promise<Array<Program>>;
    listSections(programId: ProgramId): Promise<Array<Section>>;
    listStudents(programId: ProgramId, sectionId: SectionId): Promise<Array<Student>>;
    listTimetableEntries(programId: ProgramId | null, sectionId: SectionId | null): Promise<Array<TimetableEntry>>;
    listTimetableEntriesBySection(sectionId: SectionId): Promise<Array<TimetableEntry>>;
    seedSampleData(): Promise<Result_2>;
    updateCollegeProfile(profile: CollegeProfile): Promise<Result_1>;
    updateMyProfile(profile: LecturerProfile): Promise<Result_1>;
    updateStudent(studentId: StudentId, name: string, rollNumber: string, email: string | null): Promise<Result_1>;
    updateTimetableEntry(entryId: bigint, day: string, period: bigint, startTime: string, endTime: string, courseId: CourseId, room: string | null, notes: string | null): Promise<Result>;
}
