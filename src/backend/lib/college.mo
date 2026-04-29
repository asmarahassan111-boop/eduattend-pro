import CollegeTypes "../types/college";

module {
  public func getProfile(profile : ?CollegeTypes.CollegeProfile) : ?CollegeTypes.CollegeProfile {
    profile;
  };

  public func updateProfile(
    _currentProfile : ?CollegeTypes.CollegeProfile,
    newProfile : CollegeTypes.CollegeProfile,
  ) : CollegeTypes.CollegeProfile {
    newProfile;
  };
};
