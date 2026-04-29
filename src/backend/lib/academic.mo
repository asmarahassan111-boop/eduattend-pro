import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AcademicTypes "../types/academic";
import Common "../types/common";

module {
  public func listPrograms(programs : Map.Map<Common.ProgramId, AcademicTypes.Program>) : [AcademicTypes.Program] {
    programs.entries()
      .map<(Common.ProgramId, AcademicTypes.Program), AcademicTypes.Program>(func((_, p)) = p)
      .toArray();
  };

  public func addProgram(
    programs : Map.Map<Common.ProgramId, AcademicTypes.Program>,
    nextId : Nat,
    name : Text,
    year : Nat,
    department : Text,
  ) : Common.ProgramId {
    let program : AcademicTypes.Program = {
      id = nextId;
      name;
      year;
      department;
    };
    programs.add(nextId, program);
    nextId;
  };

  public func listSections(
    sections : Map.Map<Common.SectionId, AcademicTypes.Section>,
    programId : Common.ProgramId,
  ) : [AcademicTypes.Section] {
    sections.entries()
      .filter(func((_, s)) = s.programId == programId)
      .map<(Common.SectionId, AcademicTypes.Section), AcademicTypes.Section>(func((_, s)) = s)
      .toArray();
  };

  public func addSection(
    sections : Map.Map<Common.SectionId, AcademicTypes.Section>,
    nextId : Nat,
    programId : Common.ProgramId,
    name : Text,
  ) : Common.SectionId {
    let section : AcademicTypes.Section = {
      id = nextId;
      programId;
      name;
    };
    sections.add(nextId, section);
    nextId;
  };

  public func listCourses(courses : Map.Map<Common.CourseId, AcademicTypes.Course>) : [AcademicTypes.Course] {
    courses.entries()
      .map<(Common.CourseId, AcademicTypes.Course), AcademicTypes.Course>(func((_, c)) = c)
      .toArray();
  };

  public func addCourse(
    courses : Map.Map<Common.CourseId, AcademicTypes.Course>,
    nextId : Nat,
    name : Text,
    code : Text,
    creditHours : Nat,
  ) : Common.CourseId {
    let course : AcademicTypes.Course = {
      id = nextId;
      name;
      code;
      creditHours;
    };
    courses.add(nextId, course);
    nextId;
  };

  public func assignLecturerToCourse(
    assignments : List.List<AcademicTypes.CourseAssignment>,
    lecturerPrincipal : Principal,
    courseId : Common.CourseId,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
  ) : () {
    // Remove existing assignment for same lecturer+course+section combo if present
    let filtered = assignments.filter(func(a : AcademicTypes.CourseAssignment) : Bool {
      not (
        Principal.equal(a.lecturerPrincipal, lecturerPrincipal)
        and a.courseId == courseId
        and a.programId == programId
        and a.sectionId == sectionId
      )
    });
    assignments.clear();
    assignments.append(filtered);
    assignments.add({
      lecturerPrincipal;
      courseId;
      programId;
      sectionId;
    });
  };

  public func getLecturerCourseIds(
    assignments : List.List<AcademicTypes.CourseAssignment>,
    lecturerPrincipal : Principal,
  ) : [Common.CourseId] {
    assignments
      .filter(func(a : AcademicTypes.CourseAssignment) : Bool { Principal.equal(a.lecturerPrincipal, lecturerPrincipal) })
      .map<AcademicTypes.CourseAssignment, Common.CourseId>(func(a) = a.courseId)
      .toArray();
  };

  public func listTimetableEntries(
    timetable : List.List<AcademicTypes.TimetableEntry>,
    programId : ?Common.ProgramId,
    sectionId : ?Common.SectionId,
  ) : [AcademicTypes.TimetableEntry] {
    timetable
      .filter(func(e : AcademicTypes.TimetableEntry) : Bool {
        let matchProgram = switch (programId) {
          case (?pid) e.programId == pid;
          case null true;
        };
        let matchSection = switch (sectionId) {
          case (?sid) e.sectionId == sid;
          case null true;
        };
        matchProgram and matchSection;
      })
      .toArray();
  };

  public func addTimetableEntry(
    timetable : List.List<AcademicTypes.TimetableEntry>,
    entry : AcademicTypes.TimetableEntry,
  ) : () {
    timetable.add(entry);
  };

  public func deleteTimetableEntry(
    timetable : List.List<AcademicTypes.TimetableEntry>,
    entryId : Nat,
  ) : Common.Result<()> {
    let exists = timetable.any(func(e : AcademicTypes.TimetableEntry) : Bool { e.id == entryId });
    if (not exists) return #err("Timetable entry not found");
    let filtered = timetable.filter(func(e : AcademicTypes.TimetableEntry) : Bool { e.id != entryId });
    timetable.clear();
    timetable.append(filtered);
    #ok(());
  };

  public func updateTimetableEntry(
    timetable : List.List<AcademicTypes.TimetableEntry>,
    entryId : Nat,
    _day : Text,
    period : Nat,
    startTime : Text,
    endTime : Text,
    courseId : Common.CourseId,
    room : ?Text,
    notes : ?Text,
  ) : Common.Result<AcademicTypes.TimetableEntry> {
    // Find the existing entry
    let existing = switch (timetable.find(func(e : AcademicTypes.TimetableEntry) : Bool { e.id == entryId })) {
      case (?e) e;
      case null return #err("Timetable entry not found");
    };
    // Check for day+period conflict (same day+period in same section, different courseId)
    let conflict = timetable.any(func(e : AcademicTypes.TimetableEntry) : Bool {
      e.id != entryId
      and e.sectionId == existing.sectionId
      and e.dayOfWeek == existing.dayOfWeek
      and e.lectureNumber == period
      and e.courseId != courseId
    });
    if (conflict) return #err("A different course is already scheduled at this day and period for this section");
    let updated : AcademicTypes.TimetableEntry = {
      existing with
      startTime;
      endTime;
      courseId;
      room;
      notes;
      lectureNumber = period;
    };
    timetable.mapInPlace(func(e : AcademicTypes.TimetableEntry) : AcademicTypes.TimetableEntry {
      if (e.id == entryId) updated else e
    });
    #ok(updated);
  };

  public func listTimetableEntriesBySection(
    timetable : List.List<AcademicTypes.TimetableEntry>,
    sectionId : Common.SectionId,
  ) : [AcademicTypes.TimetableEntry] {
    timetable
      .filter(func(e : AcademicTypes.TimetableEntry) : Bool { e.sectionId == sectionId })
      .toArray();
  };
};
