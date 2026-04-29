import Map "mo:core/Map";
import AttendanceTypes "../types/attendance";
import Common "../types/common";

module {
  // Composite key compare for (SessionId, StudentId)
  public func compareKey(a : (Common.SessionId, Common.StudentId), b : (Common.SessionId, Common.StudentId)) : { #less; #equal; #greater } {
    if (a.0 < b.0) #less
    else if (a.0 > b.0) #greater
    else if (a.1 < b.1) #less
    else if (a.1 > b.1) #greater
    else #equal;
  };

  public func createSession(
    sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>,
    nextId : Nat,
    courseId : Common.CourseId,
    programId : Common.ProgramId,
    sectionId : Common.SectionId,
    lecturerPrincipal : Principal,
    date : Int,
    lectureNumber : Nat,
  ) : Common.Result<Common.SessionId> {
    // Check for duplicate session (same course+section+date+lectureNumber)
    let exists = sessions.entries().any(func((_, s)) : Bool {
      s.courseId == courseId
      and s.sectionId == sectionId
      and s.date == date
      and s.lectureNumber == lectureNumber
    });
    if (exists) {
      return #err("Session already exists for this course/section/date/lecture");
    };
    let session : AttendanceTypes.AttendanceSession = {
      id = nextId;
      courseId;
      programId;
      sectionId;
      lecturerPrincipal;
      date;
      lectureNumber;
    };
    sessions.add(nextId, session);
    #ok(nextId);
  };

  public func getSession(
    sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>,
    courseId : Common.CourseId,
    sectionId : Common.SectionId,
    date : Int,
  ) : ?AttendanceTypes.AttendanceSession {
    switch (sessions.entries().find(func((_, s)) : Bool {
      s.courseId == courseId and s.sectionId == sectionId and s.date == date
    })) {
      case (?(_, s)) ?s;
      case null null;
    };
  };

  public func getRecords(
    records : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>,
    sessionId : Common.SessionId,
  ) : [AttendanceTypes.AttendanceRecord] {
    records.entries()
      .filter(func(((sid, _), _)) = sid == sessionId)
      .map<((Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord), AttendanceTypes.AttendanceRecord>(
        func((_, r)) = r
      )
      .toArray();
  };

  public func createOrUpdateRecord(
    records : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>,
    sessionId : Common.SessionId,
    studentId : Common.StudentId,
    status : Common.AttendanceStatus,
    leaveReason : ?Text,
    remarks : ?Text,
    timestamp : Common.Timestamp,
  ) : Common.Result<()> {
    let record : AttendanceTypes.AttendanceRecord = {
      sessionId;
      studentId;
      status;
      leaveReason;
      remarks;
      timestamp;
    };
    records.add(compareKey, (sessionId, studentId), record);
    #ok(());
  };

  public func getStudentSummary(
    records : Map.Map<(Common.SessionId, Common.StudentId), AttendanceTypes.AttendanceRecord>,
    sessions : Map.Map<Common.SessionId, AttendanceTypes.AttendanceSession>,
    studentId : Common.StudentId,
    courseId : Common.CourseId,
  ) : AttendanceTypes.AttendanceSummary {
    // Collect all session IDs for this course
    let courseSessionIds = sessions.entries()
      .filter(func((_, s) : (Common.SessionId, AttendanceTypes.AttendanceSession)) : Bool { s.courseId == courseId })
      .map(func((id, _) : (Common.SessionId, AttendanceTypes.AttendanceSession)) : Common.SessionId { id })
      .toArray();

    var present = 0;
    var absent = 0;
    var late = 0;
    var leave = 0;
    var short_ = 0;

    for (sessionId in courseSessionIds.values()) {
      switch (records.get(compareKey, (sessionId, studentId))) {
        case (?rec) {
          switch (rec.status) {
            case (#Present) present += 1;
            case (#Absent) absent += 1;
            case (#Late) late += 1;
            case (#Leave) leave += 1;
            case (#Short) short_ += 1;
          };
        };
        case null {};
      };
    };

    let total = present + absent + late + leave + short_;
    let percentage : Float = if (total == 0) 0.0
      else (present + late).toFloat() / total.toFloat() * 100.0;

    {
      present;
      absent;
      late;
      leave;
      short_;
      total;
      percentage;
    };
  };
};
