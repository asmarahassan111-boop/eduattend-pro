import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type LecturerProfile = {
    principalId : Principal;
    name : Text;
    designation : Text;
    department : Text;
    assignedCourseIds : [Common.CourseId];
    profilePicture : ?Storage.ExternalBlob;
    contactInfo : ?Text;
  };

  public type Student = {
    id : Common.StudentId;
    name : Text;
    rollNumber : Text;
    programId : Common.ProgramId;
    sectionId : Common.SectionId;
    email : ?Text;
  };
};
