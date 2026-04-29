import { u as useAuth, r as reactExports, j as jsxRuntimeExports, S as Skeleton, E as ExternalBlob } from "./index-DMQ0BQf-.js";
import { B as Badge, U as User } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, a as CardContent, b as CardHeader, d as CardTitle, B as Button } from "./graduation-cap-nfkr07iq.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { L as Layout, X } from "./Layout-CQeavRj2.js";
import { c as useMyProfile, b as useCourses, k as useUpdateMyProfile, B as BookOpen } from "./use-backend-BrkdvG-h.js";
import { S as Save } from "./save-DAFMWuld.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode);
function ProfilePage() {
  const { principalText, isAdmin } = useAuth();
  const { data: profile, isLoading } = useMyProfile();
  const { data: courses = [] } = useCourses();
  const updateProfile = useUpdateMyProfile();
  const [editing, setEditing] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    designation: "",
    department: "",
    contactInfo: ""
  });
  const [uploadingPhoto, setUploadingPhoto] = reactExports.useState(false);
  const [photoPreview, setPhotoPreview] = reactExports.useState(null);
  const [pendingBlob, setPendingBlob] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  function startEditing() {
    setForm({
      name: (profile == null ? void 0 : profile.name) ?? "",
      designation: (profile == null ? void 0 : profile.designation) ?? "",
      department: (profile == null ? void 0 : profile.department) ?? "",
      contactInfo: (profile == null ? void 0 : profile.contactInfo) ?? ""
    });
    setPhotoPreview(null);
    setPendingBlob(null);
    setEditing(true);
  }
  async function handlePhotoChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const preview = URL.createObjectURL(file);
      setPhotoPreview(preview);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      setPendingBlob(blob);
    } catch {
      ue.error("Failed to load photo");
    } finally {
      setUploadingPhoto(false);
    }
  }
  async function handleSave() {
    if (!profile) return;
    const updated = {
      ...profile,
      name: form.name,
      designation: form.designation,
      department: form.department,
      contactInfo: form.contactInfo || void 0,
      profilePicture: pendingBlob ?? profile.profilePicture
    };
    const result = await updateProfile.mutateAsync(updated);
    if (result.__kind__ === "ok") {
      ue.success("Profile updated successfully");
      setEditing(false);
      setPhotoPreview(null);
      setPendingBlob(null);
    } else {
      ue.error(`Failed to update: ${result.err}`);
    }
  }
  const assignedCourses = courses.filter(
    (c) => profile == null ? void 0 : profile.assignedCourseIds.some((id) => id === c.id)
  );
  const profilePictureUrl = photoPreview ?? ((profile == null ? void 0 : profile.profilePicture) ? profile.profilePicture.getDirectURL() : null);
  const initials = (profile == null ? void 0 : profile.name) ? profile.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : principalText.slice(0, 2).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "My Profile",
      subtitle: "Manage your lecturer profile and information",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-5", "data-ocid": "profile.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-20 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
            profilePictureUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: profilePictureUrl,
                alt: (profile == null ? void 0 : profile.name) ?? "Profile",
                className: "h-20 w-20 rounded-full object-cover border-2 border-border"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary font-display text-2xl font-bold", children: initials }),
            editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                className: "absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground border-2 border-background shadow hover:bg-primary/90 transition-smooth",
                "aria-label": "Upload profile photo",
                "data-ocid": "profile.upload_photo_button",
                disabled: uploadingPhoto,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handlePhotoChange,
                "aria-label": "Profile photo file input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground leading-tight", children: (profile == null ? void 0 : profile.name) ?? "Unnamed Lecturer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: (profile == null ? void 0 : profile.designation) ?? "Lecturer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: (profile == null ? void 0 : profile.department) ?? "Department not set" }),
                (profile == null ? void 0 : profile.contactInfo) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: profile.contactInfo })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: isAdmin ? "default" : "secondary",
                  className: "text-xs shrink-0",
                  children: isAdmin ? "Admin" : "Lecturer"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2 font-mono truncate", children: [
              "ID: ",
              principalText.slice(0, 16),
              "..."
            ] })
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-primary" }),
              "Profile Information"
            ] }),
            !editing && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-7 text-xs",
                onClick: startEditing,
                "data-ocid": "profile.edit_button",
                children: "Edit Profile"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 space-y-4", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Full Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.name,
                    onChange: (e) => setForm({ ...form, name: e.target.value }),
                    placeholder: "Dr. Jane Smith",
                    "data-ocid": "profile.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Designation *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.designation,
                    onChange: (e) => setForm({ ...form, designation: e.target.value }),
                    placeholder: "Associate Professor",
                    "data-ocid": "profile.designation_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Department *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.department,
                    onChange: (e) => setForm({ ...form, department: e.target.value }),
                    placeholder: "Computer Science",
                    "data-ocid": "profile.department_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Contact Info" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.contactInfo,
                    onChange: (e) => setForm({ ...form, contactInfo: e.target.value }),
                    placeholder: "ext. 204 / email",
                    "data-ocid": "profile.contact_input"
                  }
                )
              ] })
            ] }),
            editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 rounded-md bg-muted/30 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground flex-1", children: "Click the camera icon on your avatar to upload a profile photo." }),
              pendingBlob && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs shrink-0", children: "Photo ready" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "gap-1.5",
                  onClick: handleSave,
                  disabled: updateProfile.isPending || !form.name,
                  "data-ocid": "profile.save_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5" }),
                    updateProfile.isPending ? "Saving..." : "Save Changes"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => {
                    setEditing(false);
                    setPhotoPreview(null);
                    setPendingBlob(null);
                  },
                  "data-ocid": "profile.cancel_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5 mr-1" }),
                    "Cancel"
                  ]
                }
              )
            ] })
          ] }) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: [
            { label: "Full Name", value: profile == null ? void 0 : profile.name },
            { label: "Designation", value: profile == null ? void 0 : profile.designation },
            { label: "Department", value: profile == null ? void 0 : profile.department },
            { label: "Contact Info", value: profile == null ? void 0 : profile.contactInfo }
          ].map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: field.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-body", children: field.value ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "Not set" }) })
          ] }, field.label)) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
            "Assigned Courses"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: assignedCourses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "profile.courses.empty_state",
              className: "py-5 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No courses assigned yet" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "profile.courses.list", children: assignedCourses.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `profile.course.item.${idx + 1}`,
              className: "flex items-center gap-3 rounded-md border border-border px-3 py-2.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "font-mono text-xs shrink-0",
                    children: c.code
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground flex-1 min-w-0 truncate", children: c.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
                  c.creditHours.toString(),
                  " cr"
                ] })
              ]
            },
            c.id.toString()
          )) }) })
        ] })
      ] })
    }
  );
}
export {
  ProfilePage as default
};
