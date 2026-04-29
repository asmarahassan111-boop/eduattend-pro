import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import PeopleLib "../lib/people";
import AuditLib "../lib/audit";
import PeopleTypes "../types/people";
import AuditTypes "../types/audit";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
  students : Map.Map<Common.StudentId, PeopleTypes.Student>,
  nextStudentId : { var value : Nat },
  auditLogs : List.List<AuditTypes.AuditLog>,
  nextAuditLogId : { var value : Nat },
) {
  // Resolve caller display name
  private func peopleResolveActorName(caller : Principal) : Text {
    switch (lecturers.get(caller)) {
      case (?p) p.name;
      case null caller.toText();
    };
  };

  public query ({ caller }) func getMyProfile() : async ?PeopleTypes.LecturerProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PeopleLib.getMyProfile(lecturers, caller);
  };

  public shared ({ caller }) func updateMyProfile(profile : PeopleTypes.LecturerProfile) : async Common.Result<()> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let oldVal : ?Text = switch (lecturers.get(caller)) {
      case (?p) ?debug_show(p);
      case null null;
    };
    let result = PeopleLib.updateMyProfile(lecturers, caller, profile);
    switch (result) {
      case (#ok(_)) {
        ignore AuditLib.addLog(
          auditLogs, nextAuditLogId,
          caller, profile.name,
          #UpdateProfile,
          "LecturerProfile", caller.toText(),
          oldVal, ?debug_show(profile),
          "Updated profile for " # profile.name,
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  public query ({ caller }) func listStudents(programId : Common.ProgramId, sectionId : Common.SectionId) : async [PeopleTypes.Student] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PeopleLib.listStudents(students, programId, sectionId);
  };

  public shared ({ caller }) func addStudent(
    name : Text,
    rollNumber : Text,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
    email : ?Text,
  ) : async Common.Result<Common.StudentId> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add students");
    };
    let id = PeopleLib.addStudent(students, nextStudentId.value, name, rollNumber, programId, sectionId, email);
    nextStudentId.value += 1;
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, peopleResolveActorName(caller),
      #AddStudent,
      "Student", debug_show(id),
      null, ?(name # " (" # rollNumber # ")"),
      "Added student: " # name # " rollNumber=" # rollNumber # " sectionId=" # debug_show(sectionId),
    );
    #ok(id);
  };

  public shared ({ caller }) func updateStudent(
    studentId : Common.StudentId,
    name : Text,
    rollNumber : Text,
    email : ?Text,
  ) : async Common.Result<()> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can edit students");
    };
    switch (students.get(studentId)) {
      case null #err("Student not found");
      case (?existing) {
        students.add(studentId, { existing with name; rollNumber; email });
        #ok(());
      };
    };
  };
};
