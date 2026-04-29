import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import CollegeLib "../lib/college";
import AuditLib "../lib/audit";
import CollegeTypes "../types/college";
import AuditTypes "../types/audit";
import PeopleTypes "../types/people";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  collegeProfile : { var value : ?CollegeTypes.CollegeProfile },
  lecturers : Map.Map<Principal, PeopleTypes.LecturerProfile>,
  auditLogs : List.List<AuditTypes.AuditLog>,
  nextAuditLogId : { var value : Nat },
) {
  // Resolve caller display name
  private func collegeResolveActorName(caller : Principal) : Text {
    switch (lecturers.get(caller)) {
      case (?p) p.name;
      case null caller.toText();
    };
  };

  public query func getCollegeProfile() : async ?CollegeTypes.CollegeProfile {
    CollegeLib.getProfile(collegeProfile.value);
  };

  public shared ({ caller }) func updateCollegeProfile(profile : CollegeTypes.CollegeProfile) : async Common.Result<()> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update college profile");
    };
    let oldVal : ?Text = switch (collegeProfile.value) {
      case (?p) ?debug_show(p);
      case null null;
    };
    collegeProfile.value := ?CollegeLib.updateProfile(collegeProfile.value, profile);
    ignore AuditLib.addLog(
      auditLogs, nextAuditLogId,
      caller, collegeResolveActorName(caller),
      #UpdateSettings,
      "CollegeProfile", "college",
      oldVal, ?debug_show(profile),
      "Updated college profile settings",
    );
    #ok(());
  };
};
