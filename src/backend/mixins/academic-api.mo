import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import AcademicLib "../lib/academic";
import AuditLib "../lib/audit";
import AcademicTypes "../types/academic";
import AuditTypes "../types/audit";
import PeopleTypes "../types/people";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  programs : Map.Map<Common.ProgramId, AcademicTypes.Program>,
  sections : Map.Map<Common.SectionId, AcademicTypes.Section>,
  courses : Map.Map<Common.CourseId, AcademicTypes.Course>,
  courseAssignments : List.List<AcademicTypes.CourseAssignment>,
  timetable : List.List<AcademicTypes.TimetableEntry>,
  nextProgramId : { var value : Nat },
  nextSectionId : { var value : Nat },
  nextCourseId : { var value : Nat },
  lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
  auditLogs : List.List<AuditTypes.AuditLog>,
  nextAuditLogId : { var value : Nat },
) {
  // Resolve caller display name
  private func academicResolveActorName(caller : Principal) : Text {
    switch (lecturers.get(caller)) {
      case (?p) p.name;
      case null caller.toText();
    };
  };

  public query func listPrograms() : async [AcademicTypes.Program] {
    AcademicLib.listPrograms(programs);
  };

  public query func listSections(programId : Common.ProgramId) : async [AcademicTypes.Section] {
    AcademicLib.listSections(sections, programId);
  };

  public query func listCourses() : async [AcademicTypes.Course] {
    AcademicLib.listCourses(courses);
  };

  public query func getLecturerAssignments(lecturerPrincipal : Principal) : async [AcademicTypes.CourseAssignment] {
    courseAssignments
      .filter(func(a : AcademicTypes.CourseAssignment) : Bool { Principal.equal(a.lecturerPrincipal, lecturerPrincipal) })
      .toArray();
  };

  public shared ({ caller }) func addProgram(name : Text, year : Nat, department : Text) : async Common.Result<Common.ProgramId> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add programs");
    };
    let id = AcademicLib.addProgram(programs, nextProgramId.value, name, year, department);
    nextProgramId.value += 1;
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, academicResolveActorName(caller),
      #AddProgram,
      "Program", debug_show(id),
      null, ?name,
      "Added program: " # name # " (" # department # ")",
    );
    #ok(id);
  };

  public shared ({ caller }) func addSection(programId : Common.ProgramId, name : Text) : async Common.Result<Common.SectionId> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add sections");
    };
    let id = AcademicLib.addSection(sections, nextSectionId.value, programId, name);
    nextSectionId.value += 1;
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, academicResolveActorName(caller),
      #AddSection,
      "Section", debug_show(id),
      null, ?name,
      "Added section: " # name # " to programId=" # debug_show(programId),
    );
    #ok(id);
  };

  public shared ({ caller }) func addCourse(name : Text, code : Text, creditHours : Nat) : async Common.Result<Common.CourseId> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add courses");
    };
    let id = AcademicLib.addCourse(courses, nextCourseId.value, name, code, creditHours);
    nextCourseId.value += 1;
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, academicResolveActorName(caller),
      #AddCourse,
      "Course", debug_show(id),
      null, ?(name # " (" # code # ")"),
      "Added course: " # name # " code=" # code,
    );
    #ok(id);
  };

  public shared ({ caller }) func assignLecturerToCourse(
    lecturerPrincipal : Principal,
    courseId : Common.CourseId,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
  ) : async Common.Result<()> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign lecturers");
    };
    AcademicLib.assignLecturerToCourse(courseAssignments, lecturerPrincipal, courseId, programId, sectionId);
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, academicResolveActorName(caller),
      #AssignLecturer,
      "CourseAssignment", debug_show(courseId) # ":" # debug_show(sectionId),
      null, ?lecturerPrincipal.toText(),
      "Assigned lecturer " # lecturerPrincipal.toText() # " to courseId=" # debug_show(courseId) # " sectionId=" # debug_show(sectionId),
    );
    #ok(());
  };

  public query func listTimetableEntries(programId : ?Common.ProgramId, sectionId : ?Common.SectionId) : async [AcademicTypes.TimetableEntry] {
    AcademicLib.listTimetableEntries(timetable, programId, sectionId);
  };

  public shared ({ caller }) func addTimetableEntry(entry : AcademicTypes.TimetableEntry) : async Common.Result<()> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can manage timetable");
    };
    AcademicLib.addTimetableEntry(timetable, entry);
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, academicResolveActorName(caller),
      #AddTimetableEntry,
      "TimetableEntry", debug_show(entry.id),
      null, ?debug_show(entry),
      "Added timetable entry id=" # debug_show(entry.id) # " for sectionId=" # debug_show(entry.sectionId),
    );
    #ok(());
  };

  public shared ({ caller }) func deleteTimetableEntry(entryId : Nat) : async Common.Result<()> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can manage timetable");
    };
    let oldVal : ?Text = switch (timetable.find(func(e : AcademicTypes.TimetableEntry) : Bool { e.id == entryId })) {
      case (?e) ?debug_show(e);
      case null null;
    };
    let result = AcademicLib.deleteTimetableEntry(timetable, entryId);
    switch (result) {
      case (#ok(_)) {
        ignore AuditLib.addLog(
          auditLogs, nextAuditLogId,
          caller, academicResolveActorName(caller),
          #DeleteTimetableEntry,
          "TimetableEntry", debug_show(entryId),
          oldVal, null,
          "Deleted timetable entry id=" # debug_show(entryId),
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  public shared ({ caller }) func updateTimetableEntry(
    entryId : Nat,
    day : Text,
    period : Nat,
    startTime : Text,
    endTime : Text,
    courseId : Common.CourseId,
    room : ?Text,
    notes : ?Text,
  ) : async Common.Result<AcademicTypes.TimetableEntry> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can manage timetable");
    };
    let oldVal : ?Text = switch (timetable.find(func(e : AcademicTypes.TimetableEntry) : Bool { e.id == entryId })) {
      case (?e) ?debug_show(e);
      case null null;
    };
    let result = AcademicLib.updateTimetableEntry(timetable, entryId, day, period, startTime, endTime, courseId, room, notes);
    switch (result) {
      case (#ok(updated)) {
        ignore AuditLib.addLog(
          auditLogs, nextAuditLogId,
          caller, academicResolveActorName(caller),
          #UpdateTimetableEntry,
          "TimetableEntry", debug_show(entryId),
          oldVal, ?debug_show(updated),
          "Updated timetable entry id=" # debug_show(entryId),
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  public query func listTimetableEntriesBySection(sectionId : Common.SectionId) : async [AcademicTypes.TimetableEntry] {
    AcademicLib.listTimetableEntriesBySection(timetable, sectionId);
  };
};
