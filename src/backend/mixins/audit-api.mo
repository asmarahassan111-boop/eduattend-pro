import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";

mixin (
  accessControlState : AccessControl.AccessControlState,
  auditLogs : List.List<AuditTypes.AuditLog>,
  nextAuditLogId : { var value : Nat },
) {
  public query ({ caller }) func getAuditLogs(filter : AuditTypes.AuditLogFilter) : async [AuditTypes.AuditLog] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view audit logs");
    };
    AuditLib.getAuditLogs(auditLogs, filter);
  };

  public query ({ caller }) func getAuditLogCount(filter : AuditTypes.AuditLogFilter) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view audit logs");
    };
    AuditLib.getAuditLogCount(auditLogs, filter);
  };
};
