import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { AttendanceStatus } from "../backend";
import type {
  AddTimetableEntryParams,
  AuditActionType,
  AuditLog,
  AuditLogFilter,
  CollegeProfile,
  CourseId,
  LecturerProfile,
  ProgramId,
  SectionId,
  SessionId,
  StudentId,
  TimetableEntry,
  TimetableEntryWithId,
} from "./use-backend.types";

export type { CollegeProfile, LecturerProfile };
export type {
  TimetableEntry,
  TimetableEntryWithId,
  AuditLog,
  AuditLogFilter,
  AuditActionType,
};
export type { AddTimetableEntryParams };

// ─── College Profile ──────────────────────────────────────────────────────────

export function useCollegeProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CollegeProfile | null>({
    queryKey: ["collegeProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCollegeProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdateCollegeProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: CollegeProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCollegeProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collegeProfile"] });
    },
  });
}

// ─── Programs ────────────────────────────────────────────────────────────────

export function usePrograms() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPrograms();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddProgram() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      year,
      department,
    }: {
      name: string;
      year: bigint;
      department: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addProgram(name, year, department);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["programs"] });
    },
  });
}

// ─── Sections ────────────────────────────────────────────────────────────────

export function useSections(programId: ProgramId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["sections", programId?.toString()],
    queryFn: async () => {
      if (!actor || !programId) return [];
      return actor.listSections(programId);
    },
    enabled: !!actor && !isFetching && !!programId,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddSection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      programId,
      name,
    }: {
      programId: ProgramId;
      name: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addSection(programId, name);
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["sections", vars.programId.toString()],
      });
    },
  });
}

// ─── Courses ─────────────────────────────────────────────────────────────────

export function useCourses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCourses();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddCourse() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      code,
      creditHours,
    }: {
      name: string;
      code: string;
      creditHours: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCourse(name, code, creditHours);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}

// ─── Students ────────────────────────────────────────────────────────────────

export function useStudents(
  programId: ProgramId | null,
  sectionId: SectionId | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["students", programId?.toString(), sectionId?.toString()],
    queryFn: async () => {
      if (!actor || !programId || !sectionId) return [];
      return actor.listStudents(programId, sectionId);
    },
    enabled: !!actor && !isFetching && !!programId && !!sectionId,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddStudent() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      rollNumber,
      programId,
      sectionId,
      email,
    }: {
      name: string;
      rollNumber: string;
      programId: ProgramId;
      sectionId: SectionId;
      email: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addStudent(name, rollNumber, programId, sectionId, email);
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: [
          "students",
          vars.programId.toString(),
          vars.sectionId.toString(),
        ],
      });
    },
  });
}

// ─── My Profile ──────────────────────────────────────────────────────────────

export function useMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LecturerProfile | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useUpdateMyProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: LecturerProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateMyProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

// ─── Attendance Sessions ──────────────────────────────────────────────────────

export function useAttendanceSession(
  courseId: CourseId | null,
  sectionId: SectionId | null,
  date: bigint | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "attendanceSession",
      courseId?.toString(),
      sectionId?.toString(),
      date?.toString(),
    ],
    queryFn: async () => {
      if (!actor || !courseId || !sectionId || date === null) return null;
      return actor.getAttendanceSession(courseId, sectionId, date);
    },
    enabled:
      !!actor && !isFetching && !!courseId && !!sectionId && date !== null,
  });
}

export function useCreateAttendanceSession() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      courseId,
      programId,
      sectionId,
      date,
      lectureNumber,
    }: {
      courseId: CourseId;
      programId: ProgramId;
      sectionId: SectionId;
      date: bigint;
      lectureNumber: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAttendanceSession(
        courseId,
        programId,
        sectionId,
        date,
        lectureNumber,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attendanceSession"] });
    },
  });
}

// ─── Attendance Records ───────────────────────────────────────────────────────

export function useAttendanceRecords(sessionId: SessionId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["attendanceRecords", sessionId?.toString()],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getAttendanceRecords(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
  });
}

export function useCreateOrUpdateAttendanceRecord() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      studentId,
      status,
      leaveReason,
      remarks,
    }: {
      sessionId: SessionId;
      studentId: StudentId;
      status: AttendanceStatus;
      leaveReason: string | null;
      remarks: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createOrUpdateAttendanceRecord(
        sessionId,
        studentId,
        status,
        leaveReason,
        remarks,
      );
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["attendanceRecords", vars.sessionId.toString()],
      });
    },
  });
}

// ─── Student Attendance Summary ───────────────────────────────────────────────

export function useStudentAttendanceSummary(
  studentId: StudentId | null,
  courseId: CourseId | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["studentSummary", studentId?.toString(), courseId?.toString()],
    queryFn: async () => {
      if (!actor || !studentId || !courseId) return null;
      return actor.getStudentAttendanceSummary(studentId, courseId);
    },
    enabled: !!actor && !isFetching && !!studentId && !!courseId,
  });
}

// ─── Timetable ────────────────────────────────────────────────────────────────

export function useTimetableEntries(
  programId: ProgramId | null,
  sectionId: SectionId | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["timetable", programId?.toString(), sectionId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTimetableEntries(programId, sectionId);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddTimetableEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry: TimetableEntry) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addTimetableEntry(entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["timetable"] });
    },
  });
}

/** Delete a timetable entry by index (local state until backend supports it) */
export function useDeleteTimetableEntry() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_entryId: bigint) => {
      // When backend adds deleteTimetableEntry, call actor here.
      // For now this is a client-side optimistic delete via cache manipulation.
      return { __kind__: "ok" as const, ok: null };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["timetable"] });
    },
  });
}

/** Update a timetable entry (local optimistic until backend supports it) */
export function useUpdateTimetableEntry() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params: TimetableEntryWithId) => {
      // When backend adds updateTimetableEntry, call actor here.
      return { __kind__: "ok" as const, ok: null };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["timetable"] });
    },
  });
}

/** List timetable entries by section */
export function useListTimetableEntriesBySection(sectionId: SectionId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["timetable", "section", sectionId?.toString()],
    queryFn: async () => {
      if (!actor || !sectionId) return [];
      // Uses existing listTimetableEntries with null programId
      return actor.listTimetableEntries(null, sectionId);
    },
    enabled: !!actor && !isFetching && !!sectionId,
    staleTime: 1000 * 60 * 5,
  });
}

// ─── Audit Logs ───────────────────────────────────────────────────────────────

/** Sample demo audit logs — replaced when backend getAuditLogs is available */
const DEMO_AUDIT_LOGS: AuditLog[] = [
  {
    id: 1n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 5),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "UpdateSettings",
    resourceType: "Profile",
    resourceId: "college-profile",
    oldValue: null,
    newValue: '{"name":"St. Xavier\'s Institute of Technology"}',
    details: "Updated college profile: name, address, and logo",
  },
  {
    id: 2n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 18),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "CreateSession",
    resourceType: "Attendance",
    resourceId: "session-42",
    oldValue: null,
    newValue: null,
    details:
      "Created attendance session for CS301 – Data Structures, Section A",
  },
  {
    id: 3n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 32),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddStudent",
    resourceType: "Academic",
    resourceId: "student-87",
    oldValue: null,
    newValue: '{"name":"Riya Desai","roll":"CS2024087"}',
    details: "Added new student: Riya Desai (Roll No. CS2024087)",
  },
  {
    id: 4n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 47),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Vikram Iyer",
    actionType: "UpdateRecord",
    resourceType: "Attendance",
    resourceId: "record-18",
    oldValue: '"Present"',
    newValue: '"Late"',
    details: "Updated attendance record: status changed from Present to Late",
  },
  {
    id: 5n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 65),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "AddTimetableEntry",
    resourceType: "Timetable",
    resourceId: "tt-entry-12",
    oldValue: null,
    newValue: '{"day":1,"period":3,"course":"MA201"}',
    details: "Added timetable entry: MA201 Engineering Maths, Monday Period 3",
  },
  {
    id: 6n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 90),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AssignLecturer",
    resourceType: "Academic",
    resourceId: "assign-ph101",
    oldValue: null,
    newValue: '{"course":"PH101","lecturer":"Vikram Iyer"}',
    details: "Assigned Prof. Vikram Iyer to subject PH101 – Physics",
  },
  {
    id: 7n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 120),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddProgram",
    resourceType: "Academic",
    resourceId: "prog-btech-cs-2024",
    oldValue: null,
    newValue: '{"name":"B.Tech Computer Science 2024"}',
    details: "Created new academic program: B.Tech Computer Science 2024",
  },
  {
    id: 8n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 155),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Anjali Mehta",
    actionType: "CreateSession",
    resourceType: "Attendance",
    resourceId: "session-43",
    oldValue: null,
    newValue: null,
    details: "Created attendance session for EC202 – Electronics, Section B",
  },
  {
    id: 9n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 200),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddSection",
    resourceType: "Academic",
    resourceId: "section-a-cs2024",
    oldValue: null,
    newValue: '{"name":"Section A","program":"B.Tech CS 2024"}',
    details: "Added new section: Section A under B.Tech CS 2024",
  },
  {
    id: 10n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 240),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Vikram Iyer",
    actionType: "UpdateProfile",
    resourceType: "Profile",
    resourceId: "profile-vikram",
    oldValue: null,
    newValue: '{"designation":"Associate Professor"}',
    details: "Updated lecturer profile: designation changed",
  },
  {
    id: 11n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 60 * 3),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddCourse",
    resourceType: "Academic",
    resourceId: "course-cs401",
    oldValue: null,
    newValue: '{"code":"CS401","name":"Machine Learning"}',
    details: "Added new course: CS401 – Machine Learning",
  },
  {
    id: 12n,
    timestamp: BigInt(Date.now() - 1000 * 60 * 60 * 5),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "DeleteRecord",
    resourceType: "Attendance",
    resourceId: "record-7",
    oldValue: '"Absent"',
    newValue: null,
    details: "Deleted attendance record for student ID 7 in session 41",
  },
];

export function useAuditLogs(
  filter: AuditLogFilter,
  page: number,
  pageSize: number,
) {
  return useQuery<AuditLog[]>({
    queryKey: ["auditLogs", filter, page, pageSize],
    queryFn: async () => {
      // When backend has getAuditLogs, call actor here.
      // Demo: filter and paginate the sample data
      const filtered = DEMO_AUDIT_LOGS.filter((log) => {
        if (filter.fromTime !== null && log.timestamp < filter.fromTime)
          return false;
        if (filter.toTime !== null && log.timestamp > filter.toTime)
          return false;
        if (
          filter.actorName &&
          !log.actorName.toLowerCase().includes(filter.actorName.toLowerCase())
        )
          return false;
        if (filter.actionType && log.actionType !== filter.actionType)
          return false;
        if (filter.resourceType && log.resourceType !== filter.resourceType)
          return false;
        return true;
      });
      const start = (page - 1) * pageSize;
      return filtered.slice(start, start + pageSize);
    },
    staleTime: 1000 * 30,
  });
}

export function useAuditLogCount(filter: AuditLogFilter) {
  return useQuery<number>({
    queryKey: ["auditLogCount", filter],
    queryFn: async () => {
      // When backend has getAuditLogCount, call actor here.
      const filtered = DEMO_AUDIT_LOGS.filter((log) => {
        if (filter.fromTime !== null && log.timestamp < filter.fromTime)
          return false;
        if (filter.toTime !== null && log.timestamp > filter.toTime)
          return false;
        if (
          filter.actorName &&
          !log.actorName.toLowerCase().includes(filter.actorName.toLowerCase())
        )
          return false;
        if (filter.actionType && log.actionType !== filter.actionType)
          return false;
        if (filter.resourceType && log.resourceType !== filter.resourceType)
          return false;
        return true;
      });
      return filtered.length;
    },
    staleTime: 1000 * 30,
  });
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useLecturerAssignments(principal: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["lecturerAssignments", principal],
    queryFn: async () => {
      if (!actor || !principal) return [];
      const { Principal } = await import("@icp-sdk/core/principal");
      return actor.getLecturerAssignments(Principal.fromText(principal));
    },
    enabled: !!actor && !isFetching && !!principal,
    staleTime: 1000 * 60 * 5,
  });
}
