import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import AuditTypes "../types/audit";
import Common "../types/common";

module {
  public func addLog(
    logs : List.List<AuditTypes.AuditLog>,
    nextId : { var value : Nat },
    actorPrincipal : Principal,
    actorName : Text,
    actionType : AuditTypes.AuditActionType,
    resourceType : Text,
    resourceId : Text,
    oldValue : ?Text,
    newValue : ?Text,
    details : Text,
  ) : Nat {
    let id = nextId.value;
    let log : AuditTypes.AuditLog = {
      id;
      timestamp = Time.now();
      actorPrincipal;
      actorName;
      actionType;
      resourceType;
      resourceId;
      oldValue;
      newValue;
      details;
    };
    logs.add(log);
    nextId.value += 1;
    id;
  };

  public func getAuditLogs(
    logs : List.List<AuditTypes.AuditLog>,
    filter : AuditTypes.AuditLogFilter,
  ) : [AuditTypes.AuditLog] {
    logs
      .filter(func(l : AuditTypes.AuditLog) : Bool {
        let matchFrom = switch (filter.fromTime) {
          case (?t) l.timestamp >= t;
          case null true;
        };
        let matchTo = switch (filter.toTime) {
          case (?t) l.timestamp <= t;
          case null true;
        };
        let matchActor = switch (filter.actorPrincipal) {
          case (?p) Principal.equal(l.actorPrincipal, p);
          case null true;
        };
        let matchAction = switch (filter.actionType) {
          case (?a) l.actionType == a;
          case null true;
        };
        let matchResource = switch (filter.resourceType) {
          case (?r) l.resourceType == r;
          case null true;
        };
        matchFrom and matchTo and matchActor and matchAction and matchResource;
      })
      .toArray();
  };

  public func getAuditLogCount(
    logs : List.List<AuditTypes.AuditLog>,
    filter : AuditTypes.AuditLogFilter,
  ) : Nat {
    logs
      .filter(func(l : AuditTypes.AuditLog) : Bool {
        let matchFrom = switch (filter.fromTime) {
          case (?t) l.timestamp >= t;
          case null true;
        };
        let matchTo = switch (filter.toTime) {
          case (?t) l.timestamp <= t;
          case null true;
        };
        let matchActor = switch (filter.actorPrincipal) {
          case (?p) Principal.equal(l.actorPrincipal, p);
          case null true;
        };
        let matchAction = switch (filter.actionType) {
          case (?a) l.actionType == a;
          case null true;
        };
        let matchResource = switch (filter.resourceType) {
          case (?r) l.resourceType == r;
          case null true;
        };
        matchFrom and matchTo and matchActor and matchAction and matchResource;
      })
      .size();
  };
};
