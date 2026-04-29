module {
  public type Timestamp = Int;
  public type ProgramId = Nat;
  public type SectionId = Nat;
  public type CourseId = Nat;
  public type StudentId = Nat;
  public type SessionId = Nat;
  public type LecturerId = Principal;

  public type Result<T> = { #ok : T; #err : Text };

  public type AttendanceStatus = {
    #Present;
    #Absent;
    #Late;
    #Leave;
    #Short;
  };
};
