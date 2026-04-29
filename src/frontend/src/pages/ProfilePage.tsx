import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Camera, Save, User, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useCourses,
  useMyProfile,
  useUpdateMyProfile,
} from "../hooks/use-backend";
import type { LecturerProfile } from "../hooks/use-backend";

export default function ProfilePage() {
  const { principalText, isAdmin } = useAuth();
  const { data: profile, isLoading } = useMyProfile();
  const { data: courses = [] } = useCourses();
  const updateProfile = useUpdateMyProfile();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    designation: "",
    department: "",
    contactInfo: "",
  });
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [pendingBlob, setPendingBlob] = useState<ExternalBlob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function startEditing() {
    setForm({
      name: profile?.name ?? "",
      designation: profile?.designation ?? "",
      department: profile?.department ?? "",
      contactInfo: profile?.contactInfo ?? "",
    });
    setPhotoPreview(null);
    setPendingBlob(null);
    setEditing(true);
  }

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const preview = URL.createObjectURL(file);
      setPhotoPreview(preview);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      setPendingBlob(blob);
    } catch {
      toast.error("Failed to load photo");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSave() {
    if (!profile) return;
    const updated: LecturerProfile = {
      ...profile,
      name: form.name,
      designation: form.designation,
      department: form.department,
      contactInfo: form.contactInfo || undefined,
      profilePicture: pendingBlob ?? profile.profilePicture,
    };
    const result = await updateProfile.mutateAsync(updated);
    if (result.__kind__ === "ok") {
      toast.success("Profile updated successfully");
      setEditing(false);
      setPhotoPreview(null);
      setPendingBlob(null);
    } else {
      toast.error(`Failed to update: ${result.err}`);
    }
  }

  const assignedCourses = courses.filter((c) =>
    profile?.assignedCourseIds.some((id) => id === c.id),
  );

  const profilePictureUrl =
    photoPreview ??
    (profile?.profilePicture ? profile.profilePicture.getDirectURL() : null);

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : principalText.slice(0, 2).toUpperCase();

  return (
    <Layout
      title="My Profile"
      subtitle="Manage your lecturer profile and information"
    >
      <div className="max-w-xl space-y-5" data-ocid="profile.page">
        {/* Profile Avatar Card */}
        <Card className="border-border shadow-subtle">
          <CardContent className="p-6">
            {isLoading ? (
              <div className="flex items-center gap-4">
                <Skeleton className="h-20 w-20 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative shrink-0">
                  {profilePictureUrl ? (
                    <img
                      src={profilePictureUrl}
                      alt={profile?.name ?? "Profile"}
                      className="h-20 w-20 rounded-full object-cover border-2 border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-2xl font-bold">
                      {initials}
                    </div>
                  )}
                  {editing && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground border-2 border-background shadow hover:bg-primary/90 transition-smooth"
                      aria-label="Upload profile photo"
                      data-ocid="profile.upload_photo_button"
                      disabled={uploadingPhoto}
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                    aria-label="Profile photo file input"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-semibold text-foreground leading-tight">
                        {profile?.name ?? "Unnamed Lecturer"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {profile?.designation ?? "Lecturer"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {profile?.department ?? "Department not set"}
                      </p>
                      {profile?.contactInfo && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {profile.contactInfo}
                        </p>
                      )}
                    </div>
                    <Badge
                      variant={isAdmin ? "default" : "secondary"}
                      className="text-xs shrink-0"
                    >
                      {isAdmin ? "Admin" : "Lecturer"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 font-mono truncate">
                    ID: {principalText.slice(0, 16)}...
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Profile Form / Display */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Profile Information
              </CardTitle>
              {!editing && !isLoading && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs"
                  onClick={startEditing}
                  data-ocid="profile.edit_button"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            {editing ? (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Full Name *
                    </Label>
                    <Input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Dr. Jane Smith"
                      data-ocid="profile.name_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Designation *
                    </Label>
                    <Input
                      value={form.designation}
                      onChange={(e) =>
                        setForm({ ...form, designation: e.target.value })
                      }
                      placeholder="Associate Professor"
                      data-ocid="profile.designation_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Department *
                    </Label>
                    <Input
                      value={form.department}
                      onChange={(e) =>
                        setForm({ ...form, department: e.target.value })
                      }
                      placeholder="Computer Science"
                      data-ocid="profile.department_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Contact Info
                    </Label>
                    <Input
                      value={form.contactInfo}
                      onChange={(e) =>
                        setForm({ ...form, contactInfo: e.target.value })
                      }
                      placeholder="ext. 204 / email"
                      data-ocid="profile.contact_input"
                    />
                  </div>
                </div>

                {/* Photo upload hint */}
                {editing && (
                  <div className="flex items-center gap-2 p-3 rounded-md bg-muted/30 border border-border">
                    <Camera className="h-4 w-4 text-muted-foreground shrink-0" />
                    <p className="text-xs text-muted-foreground flex-1">
                      Click the camera icon on your avatar to upload a profile
                      photo.
                    </p>
                    {pendingBlob && (
                      <Badge variant="secondary" className="text-xs shrink-0">
                        Photo ready
                      </Badge>
                    )}
                  </div>
                )}

                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    className="gap-1.5"
                    onClick={handleSave}
                    disabled={updateProfile.isPending || !form.name}
                    data-ocid="profile.save_button"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {updateProfile.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditing(false);
                      setPhotoPreview(null);
                      setPendingBlob(null);
                    }}
                    data-ocid="profile.cancel_button"
                  >
                    <X className="h-3.5 w-3.5 mr-1" />
                    Cancel
                  </Button>
                </div>
              </>
            ) : isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-8 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: "Full Name", value: profile?.name },
                  { label: "Designation", value: profile?.designation },
                  { label: "Department", value: profile?.department },
                  { label: "Contact Info", value: profile?.contactInfo },
                ].map((field) => (
                  <div key={field.label} className="space-y-0.5">
                    <p className="text-xs text-muted-foreground">
                      {field.label}
                    </p>
                    <p className="text-sm text-foreground font-body">
                      {field.value ?? (
                        <span className="text-muted-foreground italic">
                          Not set
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Assigned Courses */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Assigned Courses
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {assignedCourses.length === 0 ? (
              <div
                data-ocid="profile.courses.empty_state"
                className="py-5 text-center"
              >
                <p className="text-sm text-muted-foreground">
                  No courses assigned yet
                </p>
              </div>
            ) : (
              <div className="space-y-2" data-ocid="profile.courses.list">
                {assignedCourses.map((c, idx) => (
                  <div
                    key={c.id.toString()}
                    data-ocid={`profile.course.item.${idx + 1}`}
                    className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5"
                  >
                    <Badge
                      variant="secondary"
                      className="font-mono text-xs shrink-0"
                    >
                      {c.code}
                    </Badge>
                    <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                      {c.name}
                    </span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {c.creditHours.toString()} cr
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
