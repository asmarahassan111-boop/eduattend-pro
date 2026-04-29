import Common "common";

module {
  public type AuditActionType = {
    #CreateSession;
    #UpdateRecord;
    #DeleteRecord;
    #DeleteSession;
    #AddProgram;
    #AddSection;
    #AddCourse;
    #AssignLecturer;
    #AddStudent;
    #UpdateProfile;
    #UpdateSettings;
    #AddTimetableEntry;
    #DeleteTimetableEntry;
    #UpdateTimetableEntry;
  };

  public type AuditLog = {
    id : Nat;
    timestamp : Common.Timestamp;
    actorPrincipal : Principal;
    actorName : Text;
    actionType : AuditActionType;
    resourceType : Text;
    resourceId : Text;
    oldValue : ?Text;
    newValue : ?Text;
    details : Text;
  };

  public type AuditLogFilter = {
    fromTime : ?Common.Timestamp;
    toTime : ?Common.Timestamp;
    actorPrincipal : ?Principal;
    actionType : ?AuditActionType;
    resourceType : ?Text;
  };
};
