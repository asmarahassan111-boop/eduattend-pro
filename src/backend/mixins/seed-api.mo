import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import AcademicLib "../lib/academic";
import PeopleLib "../lib/people";
import AttendanceLib "../lib/attendance";
import AcademicTypes "../types/academic";
import PeopleTypes "../types/people";
import AttendanceTypes "../types/attendance";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  programs : Map.Map<Common.ProgramId, AcademicTypes.Program>,
  sections : Map.Map<Common.SectionId, AcademicTypes.Section>,
  courses : Map.Map<Common.CourseId, AcademicTypes.Course>,
  courseAssignments : List.List<AcademicTypes.CourseAssignment>,
  timetable : List.List<AcademicTypes.TimetableEntry>,
  students : Map.Map<Common.StudentId, PeopleTypes.Student>,
  sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>,
  attendanceRecords : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>,
  nextProgramId : { var value : Nat },
  nextSectionId : { var value : Nat },
  nextCourseId : { var value : Nat },
  nextStudentId : { var value : Nat },
  nextSessionId : { var value : Nat },
) {
  public shared ({ caller }) func seedSampleData() : async Common.Result<Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can seed sample data");
    };

    // Programs
    let p1 = AcademicLib.addProgram(programs, nextProgramId.value, "Bachelor of Computer Science", 1, "Computer Science");
    nextProgramId.value += 1;
    let p2 = AcademicLib.addProgram(programs, nextProgramId.value, "Bachelor of Business Administration", 2, "Business");
    nextProgramId.value += 1;

    // Sections
    let s1 = AcademicLib.addSection(sections, nextSectionId.value, p1, "Section A");
    nextSectionId.value += 1;
    let s2 = AcademicLib.addSection(sections, nextSectionId.value, p1, "Section B");
    nextSectionId.value += 1;
    let s3 = AcademicLib.addSection(sections, nextSectionId.value, p2, "Section A");
    nextSectionId.value += 1;

    // Courses
    let c1 = AcademicLib.addCourse(courses, nextCourseId.value, "Data Structures", "CS101", 3);
    nextCourseId.value += 1;
    let c2 = AcademicLib.addCourse(courses, nextCourseId.value, "Database Systems", "CS201", 3);
    nextCourseId.value += 1;
    let c3 = AcademicLib.addCourse(courses, nextCourseId.value, "Business Communication", "BBA101", 2);
    nextCourseId.value += 1;

    // Timetable entries for Section A of BCS
    AcademicLib.addTimetableEntry(timetable, {
      id = 0;
      programId = p1; sectionId = s1; courseId = c1;
      lecturerPrincipal = caller;
      dayOfWeek = 1; lectureNumber = 1;
      startTime = "08:00"; endTime = "09:00";
      isBreak = false;
      room = null; notes = null;
    });
    AcademicLib.addTimetableEntry(timetable, {
      id = 1;
      programId = p1; sectionId = s1; courseId = c2;
      lecturerPrincipal = caller;
      dayOfWeek = 1; lectureNumber = 2;
      startTime = "09:00"; endTime = "10:00";
      isBreak = false;
      room = null; notes = null;
    });

    // Students for BCS Section A
    let st1 = PeopleLib.addStudent(students, nextStudentId.value, "Alice Johnson", "CS-001", p1, s1, ?"alice@example.com");
    nextStudentId.value += 1;
    let st2 = PeopleLib.addStudent(students, nextStudentId.value, "Bob Smith", "CS-002", p1, s1, ?"bob@example.com");
    nextStudentId.value += 1;
    let st3 = PeopleLib.addStudent(students, nextStudentId.value, "Carol Williams", "CS-003", p1, s1, ?"carol@example.com");
    nextStudentId.value += 1;

    // Students for BCS Section B
    let st4 = PeopleLib.addStudent(students, nextStudentId.value, "David Brown", "CS-004", p1, s2, ?"david@example.com");
    nextStudentId.value += 1;
    let st5 = PeopleLib.addStudent(students, nextStudentId.value, "Eva Davis", "CS-005", p1, s2, ?"eva@example.com");
    nextStudentId.value += 1;

    // Sample attendance session
    let sessionResult = AttendanceLib.createSession(sessions, nextSessionId.value, c1, p1, s1, caller, 20240115, 1);
    let sessionId = switch (sessionResult) {
      case (#ok(id)) { nextSessionId.value += 1; id };
      case (#err(_)) { nextSessionId.value };
    };

    // Sample attendance records
    ignore AttendanceLib.createOrUpdateRecord(attendanceRecords, sessionId, st1, #Present, null, null, Time.now());
    ignore AttendanceLib.createOrUpdateRecord(attendanceRecords, sessionId, st2, #Absent, null, null, Time.now());
    ignore AttendanceLib.createOrUpdateRecord(attendanceRecords, sessionId, st3, #Late, null, ?"Arrived 10 mins late", Time.now());

    #ok("Sample data seeded successfully");
  };
};
