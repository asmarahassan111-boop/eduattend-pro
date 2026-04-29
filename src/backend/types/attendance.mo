import Common "common";

module {
  public type AttendanceSession = {
    id : Common.SessionId;
    courseId : Common.CourseId;
    programId : Common.ProgramId;
    sectionId : Common.SectionId;
    lecturerPrincipal : Principal;
    date : Int; // YYYYMMDD
    lectureNumber : Nat;
  };

  public type AttendanceRecord = {
    sessionId : Common.SessionId;
    studentId : Common.StudentId;
    status : Common.AttendanceStatus;
    leaveReason : ?Text;
    remarks : ?Text;
    timestamp : Common.Timestamp;
  };

  public type AttendanceSummary = {
    present : Nat;
    absent : Nat;
    late : Nat;
    leave : Nat;
    short_ : Nat;
    total : Nat;
    percentage : Float;
  };
};
