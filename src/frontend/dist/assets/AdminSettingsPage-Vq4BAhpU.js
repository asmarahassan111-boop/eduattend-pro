import { j as jsxRuntimeExports, c as cn, r as reactExports, S as Skeleton, E as ExternalBlob } from "./index-DMQ0BQf-.js";
import { B as Badge } from "./index-CC_g0QWn.js";
import { c as createLucideIcon, C as Card, b as CardHeader, d as CardTitle, a as CardContent, G as GraduationCap, B as Button } from "./graduation-cap-nfkr07iq.js";
import { I as Input } from "./input-Bl3Wk4g0.js";
import { L as Label } from "./label-D7lgDUnR.js";
import { u as useCollegeProfile, r as useUpdateCollegeProfile, S as Separator } from "./use-backend-BrkdvG-h.js";
import { u as ue } from "./index-Bxu0F6lG.js";
import { L as Layout } from "./Layout-CQeavRj2.js";
import { S as Save } from "./save-DAFMWuld.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
];
const SlidersVertical = createLucideIcon("sliders-vertical", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const DEFAULT_THRESHOLD = 75;
function AdminSettingsPage() {
  const { data: profile, isLoading } = useCollegeProfile();
  const updateProfile = useUpdateCollegeProfile();
  const [form, setForm] = reactExports.useState({
    name: "",
    address: "",
    accentColor: "#1e3a6e"
  });
  const [threshold, setThreshold] = reactExports.useState(DEFAULT_THRESHOLD);
  const [initialized, setInitialized] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const stored = localStorage.getItem("attendanceThreshold");
    if (stored !== null) {
      const parsed = Number(stored);
      if (!Number.isNaN(parsed)) setThreshold(parsed);
    }
  }, []);
  const [logoPreview, setLogoPreview] = reactExports.useState(null);
  const [pendingLogo, setPendingLogo] = reactExports.useState(null);
  const [uploadingLogo, setUploadingLogo] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  if (!initialized && profile) {
    setForm({
      name: profile.name,
      address: profile.address,
      accentColor: profile.accentColor
    });
    setInitialized(true);
  }
  async function handleLogoChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const preview = URL.createObjectURL(file);
      setLogoPreview(preview);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      setPendingLogo(blob);
    } catch {
      ue.error("Failed to load logo image");
    } finally {
      setUploadingLogo(false);
    }
  }
  async function handleSave(e) {
    e.preventDefault();
    const updated = {
      name: form.name,
      address: form.address,
      accentColor: form.accentColor,
      logo: pendingLogo ?? (profile == null ? void 0 : profile.logo)
    };
    const result = await updateProfile.mutateAsync(updated);
    if (result.__kind__ === "ok") {
      ue.success("Settings saved successfully");
    } else {
      ue.error(`Failed to save: ${result.err}`);
    }
  }
  const effectiveLogoUrl = logoPreview ?? ((profile == null ? void 0 : profile.logo) ? profile.logo.getDirectURL() : null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Admin Settings",
      subtitle: "Configure college profile, branding, and attendance rules",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-5", "data-ocid": "admin_settings.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4 text-primary" }),
            "Institutional Branding"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "College / Institution Logo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 overflow-hidden shrink-0", children: effectiveLogoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: effectiveLogoUrl,
                    alt: "College logo",
                    className: "h-full w-full object-cover"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-7 w-7 text-muted-foreground/50" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      className: "gap-1.5 text-xs h-8",
                      onClick: () => {
                        var _a;
                        return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                      },
                      disabled: uploadingLogo,
                      "data-ocid": "admin_settings.logo_upload_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-3.5 w-3.5" }),
                        uploadingLogo ? "Loading..." : "Upload Logo"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5", children: "PNG, JPG, SVG · Max 2MB" }),
                  pendingLogo && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs mt-1", children: "New logo ready to save" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: handleLogoChange,
                  "aria-label": "Logo file input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Institution Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  required: true,
                  value: form.name,
                  onChange: (e) => setForm({ ...form, name: e.target.value }),
                  placeholder: "e.g. National Institute of Technology",
                  "data-ocid": "admin_settings.college_name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Address / Location" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  value: form.address,
                  onChange: (e) => setForm({ ...form, address: e.target.value }),
                  placeholder: "e.g. 123 College Road, Mumbai, Maharashtra 400001",
                  className: "resize-none text-sm",
                  rows: 2,
                  "data-ocid": "admin_settings.college_address_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Accent Color" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "color",
                    value: form.accentColor,
                    onChange: (e) => setForm({ ...form, accentColor: e.target.value }),
                    className: "h-9 w-14 rounded border border-input cursor-pointer bg-background",
                    "data-ocid": "admin_settings.accent_color_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.accentColor,
                    onChange: (e) => setForm({ ...form, accentColor: e.target.value }),
                    className: "flex-1 font-mono text-xs",
                    placeholder: "#1e3a6e"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                className: "gap-1.5 w-full sm:w-auto",
                disabled: updateProfile.isPending || !form.name,
                "data-ocid": "admin_settings.save_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
                  updateProfile.isPending ? "Saving..." : "Save Settings"
                ]
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-subtle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersVertical, { className: "h-4 w-4 text-primary" }),
            "Attendance Rules"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Minimum Attendance Threshold (%)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "50",
                    max: "100",
                    value: threshold,
                    onChange: (e) => setThreshold(Number(e.target.value)),
                    className: "w-24 font-mono",
                    "data-ocid": "admin_settings.threshold_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full bg-primary rounded-full transition-smooth",
                      style: { width: `${threshold}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    "Students below ",
                    threshold,
                    "% will be highlighted with an alert"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 rounded-md bg-amber-50/60 border border-amber-200", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-600 text-sm", children: "⚠" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-700", children: [
                "Default threshold is ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                  DEFAULT_THRESHOLD,
                  "%"
                ] }),
                ". This setting affects attendance alerts across all records and reports."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "gap-1.5 text-xs",
                onClick: () => {
                  localStorage.setItem("attendanceThreshold", String(threshold));
                  ue.success(`Threshold set to ${threshold}%`);
                },
                "data-ocid": "admin_settings.save_threshold_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5" }),
                  "Save Threshold"
                ]
              }
            )
          ] })
        ] }),
        (profile || form.name) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-subtle",
            "data-ocid": "admin_settings.preview_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm text-muted-foreground", children: "Dashboard Header Preview" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-4 py-2 flex items-center gap-2",
                      style: {
                        backgroundColor: form.accentColor || (profile == null ? void 0 : profile.accentColor) || "#1e3a6e"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-5 w-5 items-center justify-center rounded bg-white/20 overflow-hidden shrink-0", children: effectiveLogoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: effectiveLogoUrl,
                            alt: "Logo",
                            className: "h-5 w-5 object-cover"
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3 text-white" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-display text-xs font-semibold truncate", children: form.name || (profile == null ? void 0 : profile.name) || "Institution Name" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-white/60 text-[10px] hidden sm:block truncate", children: form.address || (profile == null ? void 0 : profile.address) || "Address" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card px-4 py-2.5 flex items-center gap-3 border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-5 rounded-full bg-primary/10" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-20 rounded bg-muted" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-5 rounded-full bg-muted" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-12 rounded bg-muted" })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 text-center", children: "This is how your branding appears in the app header" })
              ] })
            ]
          }
        )
      ] })
    }
  );
}
export {
  AdminSettingsPage as default
};
