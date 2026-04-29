import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type CollegeProfile = {
    name : Text;
    logo : ?Storage.ExternalBlob;
    accentColor : Text;
    address : Text;
  };
};
