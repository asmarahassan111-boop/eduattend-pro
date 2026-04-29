import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CollegeTypes "types/college";
import AcademicTypes "types/academic";
import PeopleTypes "types/people";
import AttendanceTypes "types/attendance";
import AuditTypes "types/audit";
import Common "types/common";
import CollegeApi "mixins/college-api";
import AcademicApi "mixins/academic-api";
import PeopleApi "mixins/people-api";
import AttendanceApi "mixins/attendance-api";
import SeedApi "mixins/seed-api";
import AuditApi "mixins/audit-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage
  include MixinObjectStorage();

  // College profile state
  let collegeProfileHolder = { var value : ?CollegeTypes.CollegeProfile = null };

  // Academic state
  let programs = Map.empty<Common.ProgramId, AcademicTypes.Program>();
  let sections = Map.empty<Common.SectionId, AcademicTypes.Section>();
  let courses = Map.empty<Common.CourseId, AcademicTypes.Course>();
  let courseAssignments = List.empty<AcademicTypes.CourseAssignment>();
  let timetable = List.empty<AcademicTypes.TimetableEntry>();
  let nextProgramId = { var value : Nat = 1 };
  let nextSectionId = { var value : Nat = 1 };
  let nextCourseId = { var value : Nat = 1 };

  // People state
  let lecturers = Map.empty<Principal, PeopleTypes.LecturerProfile>();
  let students = Map.empty<Common.StudentId, PeopleTypes.Student>();
  let nextStudentId = { var value : Nat = 1 };

  // Attendance state
  let sessions = Map.empty<Common.SessionId, AttendanceTypes.AttendanceSession>();
  let attendanceRecords = Map.empty<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>();
  let nextSessionId = { var value : Nat = 1 };

  // Audit state
  let auditLogs = List.empty<AuditTypes.AuditLog>();
  let nextAuditLogId = { var value : Nat = 1 };

  // Mixins
  include CollegeApi(accessControlState, collegeProfileHolder, lecturers, auditLogs, nextAuditLogId);
  include AcademicApi(accessControlState, programs, sections, courses, courseAssignments, timetable, nextProgramId, nextSectionId, nextCourseId, lecturers, auditLogs, nextAuditLogId);
  include PeopleApi(accessControlState, lecturers, students, nextStudentId, auditLogs, nextAuditLogId);
  include AttendanceApi(accessControlState, sessions, attendanceRecords, courseAssignments, nextSessionId, lecturers, auditLogs, nextAuditLogId);
  include SeedApi(accessControlState, programs, sections, courses, courseAssignments, timetable, students, sessions, attendanceRecords, nextProgramId, nextSectionId, nextCourseId, nextStudentId, nextSessionId);
  include AuditApi(accessControlState, auditLogs, nextAuditLogId);
};
