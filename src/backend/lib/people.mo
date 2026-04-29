import Map "mo:core/Map";
import Principal "mo:core/Principal";
import PeopleTypes "../types/people";
import Common "../types/common";

module {
  public func getMyProfile(
    lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
    caller : Principal,
  ) : ?PeopleTypes.LecturerProfile {
    lecturers.get(caller);
  };

  public func updateMyProfile(
    lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
    caller : Principal,
    profile : PeopleTypes.LecturerProfile,
  ) : Common.Result<()> {
    // Ensure the principalId in the profile matches the caller
    if (not Principal.equal(profile.principalId, caller)) {
      return #err("Profile principalId must match caller");
    };
    lecturers.add(caller, profile);
    #ok(());
  };

  public func listStudents(
    students : Map.Map<Common.StudentId, PeopleTypes.Student>,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
  ) : [PeopleTypes.Student] {
    students.entries()
      .filter(func((_, s)) = s.programId == programId and s.sectionId == sectionId)
      .map<(Common.StudentId, PeopleTypes.Student), PeopleTypes.Student>(func((_, s)) = s)
      .toArray();
  };

  public func addStudent(
    students : Map.Map<Common.StudentId, PeopleTypes.Student>,
    nextId : Nat,
    name : Text,
    rollNumber : Text,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
    email : ?Text,
  ) : Common.StudentId {
    let student : PeopleTypes.Student = {
      id = nextId;
      name;
      rollNumber;
      programId;
      sectionId;
      email;
    };
    students.add(nextId, student);
    nextId;
  };
};
