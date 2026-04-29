import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import AttendanceLib "../lib/attendance";
import AuditLib "../lib/audit";
import AcademicTypes "../types/academic";
import AttendanceTypes "../types/attendance";
import AuditTypes "../types/audit";
import PeopleTypes "../types/people";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>,
  records : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>,
  courseAssignments : List.List<AcademicTypes.CourseAssignment>,
  nextSessionId : { var value : Nat },
  lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
  auditLogs : List.List<AuditTypes.AuditLog>,
  nextAuditLogId : { var value : Nat },
) {
  // Resolve caller display name
  private func attendanceResolveActorName(caller : Principal) : Text {
    switch (lecturers.get(caller)) {
      case (?p) p.name;
      case null caller.toText();
    };
  };

  // Check if caller is assigned lecturer for this course+section
  private func isAssignedLecturer(caller : Principal, courseId : Common.CourseId, sectionId : Common.SectionId) : Bool {
    courseAssignments.any(func(a : AcademicTypes.CourseAssignment) : Bool {
      Principal.equal(a.lecturerPrincipal, caller)
      and a.courseId == courseId
      and a.sectionId == sectionId
    });
  };

  public query func getAttendanceSession(courseId : Common.CourseId, sectionId : Common.SectionId, date : Int) : async ?AttendanceTypes.AttendanceSession {
    AttendanceLib.getSession(sessions, courseId, sectionId, date);
  };

  public query func getAttendanceRecords(sessionId : Common.SessionId) : async [AttendanceTypes.AttendanceRecord] {
    AttendanceLib.getRecords(records, sessionId);
  };

  public query func getStudentAttendanceSummary(studentId : Common.StudentId, courseId : Common.CourseId) : async AttendanceTypes.AttendanceSummary {
    AttendanceLib.getStudentSummary(records, sessions, studentId, courseId);
  };

  public shared ({ caller }) func createAttendanceSession(
    courseId : Common.CourseId,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
    date : Int,
    lectureNumber : Nat,
  ) : async Common.Result<Common.SessionId> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    if (not isAdmin and not isAssignedLecturer(caller, courseId, sectionId)) {
      Runtime.trap("Unauthorized: You are not assigned to this course/section");
    };
    let result = AttendanceLib.createSession(sessions, nextSessionId.value, courseId, programId, sectionId, caller, date, lectureNumber);
    switch (result) {
      case (#ok(sessionId)) {
        nextSessionId.value += 1;
        ignore AuditLib.addLog(
          auditLogs, nextAuditLogId,
          caller, attendanceResolveActorName(caller),
          #CreateSession,
          "AttendanceSession", debug_show(sessionId),
          null, null,
          "Created attendance session for courseId=" # debug_show(courseId) # " sectionId=" # debug_show(sectionId),
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  public shared ({ caller }) func createOrUpdateAttendanceRecord(
    sessionId : Common.SessionId,
    studentId : Common.StudentId,
    status : Common.AttendanceStatus,
    leaveReason : ?Text,
    remarks : ?Text,
  ) : async Common.Result<()> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    // Verify the session belongs to the caller (or caller is admin)
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    if (not isAdmin) {
      switch (sessions.get(sessionId)) {
        case null Runtime.trap("Session not found");
        case (?session) {
          if (not Principal.equal(session.lecturerPrincipal, caller)) {
            Runtime.trap("Unauthorized: You can only update records for your own sessions");
          };
        };
      };
    };
    let isUpdate = records.containsKey(AttendanceLib.compareKey, (sessionId, studentId));
    let oldVal : ?Text = switch (records.get(AttendanceLib.compareKey, (sessionId, studentId))) {
      case (?r) ?debug_show(r.status);
      case null null;
    };
    let result = AttendanceLib.createOrUpdateRecord(records, sessionId, studentId, status, leaveReason, remarks, Time.now());
    switch (result) {
      case (#ok(_)) {
        let action : AuditTypes.AuditActionType = if (isUpdate) #UpdateRecord else #CreateSession;
        ignore AuditLib.addLog(
          auditLogs, nextAuditLogId,
          caller, attendanceResolveActorName(caller),
          action,
          "AttendanceRecord", debug_show(sessionId) # ":" # debug_show(studentId),
          oldVal, ?debug_show(status),
          "Updated attendance for student " # debug_show(studentId) # " in session " # debug_show(sessionId),
        );
      };
      case (#err(_)) {};
    };
    result;
  };
};
