import type { backendInterface } from "../backend";
import {
  AttendanceStatus,
  AuditActionType,
  UserRole,
  type AttendanceRecord,
  type AttendanceSummary,
  type AttendanceSession,
  type AuditLog,
  type CollegeProfile,
  type Course,
  type CourseAssignment,
  type LecturerProfile,
  type Program,
  type Section,
  type Student,
  type TimetableEntry,
} from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.fromText("aaaaa-aa");

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async () => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: "mock", blob_hash: "" }),
  _immutableObjectStorageRefillCashier: async () => ({}),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
  addCourse: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  addProgram: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  addSection: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  addStudent: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  addTimetableEntry: async () => ({ __kind__: "ok", ok: null }),
  assignCallerUserRole: async () => undefined,
  assignLecturerToCourse: async () => ({ __kind__: "ok", ok: null }),
  createAttendanceSession: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  createOrUpdateAttendanceRecord: async () => ({ __kind__: "ok", ok: null }),

  getAttendanceRecords: async (): Promise<AttendanceRecord[]> => [
    {
      status: AttendanceStatus.Present,
      studentId: BigInt(1),
      timestamp: BigInt(Date.now()),
      sessionId: BigInt(1),
    },
    {
      status: AttendanceStatus.Absent,
      studentId: BigInt(2),
      timestamp: BigInt(Date.now()),
      sessionId: BigInt(1),
    },
    {
      status: AttendanceStatus.Late,
      studentId: BigInt(3),
      timestamp: BigInt(Date.now()),
      sessionId: BigInt(1),
    },
    {
      status: AttendanceStatus.Leave,
      studentId: BigInt(4),
      leaveReason: "Medical",
      timestamp: BigInt(Date.now()),
      sessionId: BigInt(1),
    },
    {
      status: AttendanceStatus.Short,
      studentId: BigInt(5),
      timestamp: BigInt(Date.now()),
      sessionId: BigInt(1),
    },
  ],

  getAttendanceSession: async (): Promise<AttendanceSession | null> => ({
    id: BigInt(1),
    date: BigInt(Date.now()),
    lectureNumber: BigInt(1),
    sectionId: BigInt(1),
    programId: BigInt(1),
    courseId: BigInt(1),
    lecturerPrincipal: mockPrincipal,
  }),

  getCallerUserRole: async () => UserRole.user,

  getCollegeProfile: async (): Promise<CollegeProfile | null> => ({
    name: "Greenfield University",
    accentColor: "#1e3a5f",
    address: "123 Academic Avenue, Knowledge City, KC 45678",
  }),

  getLecturerAssignments: async (): Promise<CourseAssignment[]> => [
    { sectionId: BigInt(1), programId: BigInt(1), courseId: BigInt(1), lecturerPrincipal: mockPrincipal },
    { sectionId: BigInt(1), programId: BigInt(1), courseId: BigInt(2), lecturerPrincipal: mockPrincipal },
    { sectionId: BigInt(2), programId: BigInt(1), courseId: BigInt(3), lecturerPrincipal: mockPrincipal },
  ],

  getMyProfile: async (): Promise<LecturerProfile | null> => ({
    name: "Dr. Sarah Mitchell",
    designation: "Associate Professor",
    department: "Computer Science",
    assignedCourseIds: [BigInt(1), BigInt(2), BigInt(3)],
    principalId: mockPrincipal,
    contactInfo: "s.mitchell@greenfield.edu",
  }),

  getStudentAttendanceSummary: async (): Promise<AttendanceSummary> => ({
    total: BigInt(40),
    present: BigInt(32),
    late: BigInt(3),
    leave: BigInt(2),
    short: BigInt(1),
    absent: BigInt(2),
    percentage: 85.0,
  }),

  isCallerAdmin: async () => false,

  listCourses: async (): Promise<Course[]> => [
    { id: BigInt(1), name: "Data Structures & Algorithms", code: "CS301", creditHours: BigInt(3) },
    { id: BigInt(2), name: "Database Management Systems", code: "CS302", creditHours: BigInt(3) },
    { id: BigInt(3), name: "Operating Systems", code: "CS303", creditHours: BigInt(3) },
    { id: BigInt(4), name: "Software Engineering", code: "CS401", creditHours: BigInt(3) },
  ],

  listPrograms: async (): Promise<Program[]> => [
    { id: BigInt(1), name: "B.Sc. Computer Science", year: BigInt(3), department: "Computer Science" },
    { id: BigInt(2), name: "B.Sc. Information Technology", year: BigInt(2), department: "Information Technology" },
    { id: BigInt(3), name: "M.Sc. Computer Science", year: BigInt(1), department: "Computer Science" },
  ],

  listSections: async (): Promise<Section[]> => [
    { id: BigInt(1), name: "Section A", programId: BigInt(1) },
    { id: BigInt(2), name: "Section B", programId: BigInt(1) },
    { id: BigInt(3), name: "Section C", programId: BigInt(1) },
  ],

  listStudents: async (): Promise<Student[]> => [
    { id: BigInt(1), name: "Alice Johnson", rollNumber: "CS3A001", programId: BigInt(1), sectionId: BigInt(1), email: "alice@student.greenfield.edu" },
    { id: BigInt(2), name: "Bob Williams", rollNumber: "CS3A002", programId: BigInt(1), sectionId: BigInt(1), email: "bob@student.greenfield.edu" },
    { id: BigInt(3), name: "Carol Davis", rollNumber: "CS3A003", programId: BigInt(1), sectionId: BigInt(1), email: "carol@student.greenfield.edu" },
    { id: BigInt(4), name: "David Brown", rollNumber: "CS3A004", programId: BigInt(1), sectionId: BigInt(1), email: "david@student.greenfield.edu" },
    { id: BigInt(5), name: "Emma Wilson", rollNumber: "CS3A005", programId: BigInt(1), sectionId: BigInt(1), email: "emma@student.greenfield.edu" },
    { id: BigInt(6), name: "Frank Thompson", rollNumber: "CS3A006", programId: BigInt(1), sectionId: BigInt(1) },
    { id: BigInt(7), name: "Grace Martinez", rollNumber: "CS3A007", programId: BigInt(1), sectionId: BigInt(1) },
    { id: BigInt(8), name: "Henry Anderson", rollNumber: "CS3A008", programId: BigInt(1), sectionId: BigInt(1) },
  ],

  listTimetableEntries: async (): Promise<TimetableEntry[]> => [
    { id: BigInt(1), dayOfWeek: BigInt(1), lectureNumber: BigInt(1), startTime: "08:00", endTime: "09:00", courseId: BigInt(1), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(2), dayOfWeek: BigInt(1), lectureNumber: BigInt(2), startTime: "09:00", endTime: "10:00", courseId: BigInt(2), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(3), dayOfWeek: BigInt(1), lectureNumber: BigInt(3), startTime: "10:00", endTime: "10:30", courseId: BigInt(0), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: true },
    { id: BigInt(4), dayOfWeek: BigInt(1), lectureNumber: BigInt(4), startTime: "10:30", endTime: "11:30", courseId: BigInt(3), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(5), dayOfWeek: BigInt(2), lectureNumber: BigInt(1), startTime: "08:00", endTime: "09:00", courseId: BigInt(3), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(6), dayOfWeek: BigInt(2), lectureNumber: BigInt(2), startTime: "09:00", endTime: "10:00", courseId: BigInt(1), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
  ],

  deleteTimetableEntry: async () => ({ __kind__: "ok", ok: null }),

  getAuditLogCount: async () => BigInt(3),

  getAuditLogs: async (): Promise<AuditLog[]> => [
    {
      id: BigInt(1),
      actorName: "Dr. Sarah Mitchell",
      actorPrincipal: mockPrincipal,
      actionType: AuditActionType.CreateSession,
      resourceType: "AttendanceSession",
      resourceId: "1",
      details: "Created attendance session for CS301 - Section A",
      timestamp: BigInt(Date.now() - 3600000),
    },
    {
      id: BigInt(2),
      actorName: "Admin User",
      actorPrincipal: mockPrincipal,
      actionType: AuditActionType.AddStudent,
      resourceType: "Student",
      resourceId: "9",
      details: "Added new student: John Doe (CS3A009)",
      timestamp: BigInt(Date.now() - 7200000),
      newValue: "John Doe",
    },
    {
      id: BigInt(3),
      actorName: "Dr. Sarah Mitchell",
      actorPrincipal: mockPrincipal,
      actionType: AuditActionType.UpdateRecord,
      resourceType: "AttendanceRecord",
      resourceId: "3",
      details: "Updated attendance status for Carol Davis from Absent to Present",
      timestamp: BigInt(Date.now() - 86400000),
      oldValue: "Absent",
      newValue: "Present",
    },
  ],

  listTimetableEntriesBySection: async (): Promise<TimetableEntry[]> => [
    { id: BigInt(1), dayOfWeek: BigInt(1), lectureNumber: BigInt(1), startTime: "08:00", endTime: "09:00", courseId: BigInt(1), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(2), dayOfWeek: BigInt(1), lectureNumber: BigInt(2), startTime: "09:00", endTime: "10:00", courseId: BigInt(2), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
    { id: BigInt(3), dayOfWeek: BigInt(2), lectureNumber: BigInt(1), startTime: "08:00", endTime: "09:00", courseId: BigInt(3), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
  ],

  updateTimetableEntry: async (): Promise<{ __kind__: "ok"; ok: TimetableEntry }> => ({
    __kind__: "ok",
    ok: { id: BigInt(1), dayOfWeek: BigInt(1), lectureNumber: BigInt(1), startTime: "08:00", endTime: "09:00", courseId: BigInt(1), programId: BigInt(1), sectionId: BigInt(1), lecturerPrincipal: mockPrincipal, isBreak: false },
  }),

  seedSampleData: async () => ({ __kind__: "ok", ok: "Sample data seeded successfully" }),
  updateCollegeProfile: async () => ({ __kind__: "ok", ok: null }),
  updateMyProfile: async () => ({ __kind__: "ok", ok: null }),
  updateStudent: async () => ({ __kind__: "ok", ok: null }),
};
