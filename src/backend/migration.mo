import List "mo:core/List";
import Map "mo:core/Map";
import AcademicTypes "types/academic";
import CollegeTypes "types/college";
import PeopleTypes "types/people";
import AttendanceTypes "types/attendance";
import AuditTypes "types/audit";
import Common "types/common";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  // ---- Old types (from previous version) ----
  type OldTimetableEntry = {
    programId : Common.ProgramId;
    sectionId : Common.SectionId;
    courseId : Common.CourseId;
    lecturerPrincipal : Principal;
    dayOfWeek : Nat;
    lectureNumber : Nat;
    startTime : Text;
    endTime : Text;
    isBreak : Bool;
  };

  type OldActor = {
    accessControlState : AccessControl.AccessControlState;
    collegeProfileHolder : { var value : ?CollegeTypes.CollegeProfile };
    programs : Map.Map<Common.ProgramId, AcademicTypes.Program>;
    sections : Map.Map<Common.SectionId, AcademicTypes.Section>;
    courses : Map.Map<Common.CourseId, AcademicTypes.Course>;
    courseAssignments : List.List<AcademicTypes.CourseAssignment>;
    timetable : List.List<OldTimetableEntry>;
    nextProgramId : { var value : Nat };
    nextSectionId : { var value : Nat };
    nextCourseId : { var value : Nat };
    lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>;
    students : Map.Map<Common.StudentId, PeopleTypes.Student>;
    nextStudentId : { var value : Nat };
    sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>;
    attendanceRecords : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>;
    nextSessionId : { var value : Nat };
  };

  type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    collegeProfileHolder : { var value : ?CollegeTypes.CollegeProfile };
    programs : Map.Map<Common.ProgramId, AcademicTypes.Program>;
    sections : Map.Map<Common.SectionId, AcademicTypes.Section>;
    courses : Map.Map<Common.CourseId, AcademicTypes.Course>;
    courseAssignments : List.List<AcademicTypes.CourseAssignment>;
    timetable : List.List<AcademicTypes.TimetableEntry>;
    nextProgramId : { var value : Nat };
    nextSectionId : { var value : Nat };
    nextCourseId : { var value : Nat };
    lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>;
    students : Map.Map<Common.StudentId, PeopleTypes.Student>;
    nextStudentId : { var value : Nat };
    sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>;
    attendanceRecords : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>;
    nextSessionId : { var value : Nat };
    auditLogs : List.List<AuditTypes.AuditLog>;
    nextAuditLogId : { var value : Nat };
  };

  public func run(old : OldActor) : NewActor {
    var idx : Nat = 0;
    let newTimetable = List.empty<AcademicTypes.TimetableEntry>();
    for (entry in old.timetable.values()) {
      newTimetable.add({
        entry with
        id = idx;
        room = null : ?Text;
        notes = null : ?Text;
      });
      idx += 1;
    };

    {
      accessControlState = old.accessControlState;
      collegeProfileHolder = old.collegeProfileHolder;
      programs = old.programs;
      sections = old.sections;
      courses = old.courses;
      courseAssignments = old.courseAssignments;
      timetable = newTimetable;
      nextProgramId = old.nextProgramId;
      nextSectionId = old.nextSectionId;
      nextCourseId = old.nextCourseId;
      lecturers = old.lecturers;
      students = old.students;
      nextStudentId = old.nextStudentId;
      sessions = old.sessions;
      attendanceRecords = old.attendanceRecords;
      nextSessionId = old.nextSessionId;
      auditLogs = List.empty<AuditTypes.AuditLog>();
      nextAuditLogId = { var value = 1 };
    };
  };
};
