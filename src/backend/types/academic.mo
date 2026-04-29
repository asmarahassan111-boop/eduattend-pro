import Common "common";

module {
  public type Program = {
    id : Common.ProgramId;
    name : Text;
    year : Nat;
    department : Text;
  };

  public type Section = {
    id : Common.SectionId;
    programId : Common.ProgramId;
    name : Text;
  };

  public type Course = {
    id : Common.CourseId;
    name : Text;
    code : Text;
    creditHours : Nat;
  };

  public type CourseAssignment = {
    lecturerPrincipal : Principal;
    courseId : Common.CourseId;
    programId : Common.ProgramId;
    sectionId : Common.SectionId;
  };

  public type TimetableEntry = {
    id : Nat;
    programId : Common.ProgramId;
    sectionId : Common.SectionId;
    courseId : Common.CourseId;
    lecturerPrincipal : Principal;
    dayOfWeek : Nat; // 1=Mon, 7=Sun
    lectureNumber : Nat;
    startTime : Text;
    endTime : Text;
    isBreak : Bool;
    room : ?Text;
    notes : ?Text;
  };
};
