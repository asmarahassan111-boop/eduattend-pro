import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Building2, GraduationCap, Image, Save, Sliders } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { Layout } from "../components/Layout";
import {
  useCollegeProfile,
  useUpdateCollegeProfile,
} from "../hooks/use-backend";
import type { CollegeProfile } from "../hooks/use-backend";

const DEFAULT_THRESHOLD = 75;

export default function AdminSettingsPage() {
  const { data: profile, isLoading } = useCollegeProfile();
  const updateProfile = useUpdateCollegeProfile();

  const [form, setForm] = useState({
    name: "",
    address: "",
    accentColor: "#1e3a6e",
  });
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);
  const [initialized, setInitialized] = useState(false);

  // Read persisted threshold from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("attendanceThreshold");
    if (stored !== null) {
      const parsed = Number(stored);
      if (!Number.isNaN(parsed)) setThreshold(parsed);
    }
  }, []);

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [pendingLogo, setPendingLogo] = useState<ExternalBlob | null>(null);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize form once profile loads
  if (!initialized && profile) {
    setForm({
      name: profile.name,
      address: profile.address,
      accentColor: profile.accentColor,
    });
    setInitialized(true);
  }

  async function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const preview = URL.createObjectURL(file);
      setLogoPreview(preview);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      setPendingLogo(blob);
    } catch {
      toast.error("Failed to load logo image");
    } finally {
      setUploadingLogo(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const updated: CollegeProfile = {
      name: form.name,
      address: form.address,
      accentColor: form.accentColor,
      logo: pendingLogo ?? profile?.logo,
    };
    const result = await updateProfile.mutateAsync(updated);
    if (result.__kind__ === "ok") {
      toast.success("Settings saved successfully");
    } else {
      toast.error(`Failed to save: ${result.err}`);
    }
  }

  const effectiveLogoUrl =
    logoPreview ?? (profile?.logo ? profile.logo.getDirectURL() : null);

  return (
    <Layout
      title="Admin Settings"
      subtitle="Configure college profile, branding, and attendance rules"
    >
      <div className="max-w-xl space-y-5" data-ocid="admin_settings.page">
        {/* Branding Section */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              Institutional Branding
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                {/* Logo Upload */}
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    College / Institution Logo
                  </Label>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 overflow-hidden shrink-0">
                      {effectiveLogoUrl ? (
                        <img
                          src={effectiveLogoUrl}
                          alt="College logo"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <GraduationCap className="h-7 w-7 text-muted-foreground/50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-1.5 text-xs h-8"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploadingLogo}
                        data-ocid="admin_settings.logo_upload_button"
                      >
                        <Image className="h-3.5 w-3.5" />
                        {uploadingLogo ? "Loading..." : "Upload Logo"}
                      </Button>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        PNG, JPG, SVG · Max 2MB
                      </p>
                      {pendingLogo && (
                        <Badge variant="secondary" className="text-xs mt-1">
                          New logo ready to save
                        </Badge>
                      )}
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoChange}
                    aria-label="Logo file input"
                  />
                </div>

                <Separator />

                {/* Institution Name */}
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Institution Name *
                  </Label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. National Institute of Technology"
                    data-ocid="admin_settings.college_name_input"
                  />
                </div>

                {/* Address */}
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Address / Location
                  </Label>
                  <Textarea
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="e.g. 123 College Road, Mumbai, Maharashtra 400001"
                    className="resize-none text-sm"
                    rows={2}
                    data-ocid="admin_settings.college_address_input"
                  />
                </div>

                {/* Accent Color */}
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Accent Color
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.accentColor}
                      onChange={(e) =>
                        setForm({ ...form, accentColor: e.target.value })
                      }
                      className="h-9 w-14 rounded border border-input cursor-pointer bg-background"
                      data-ocid="admin_settings.accent_color_input"
                    />
                    <Input
                      value={form.accentColor}
                      onChange={(e) =>
                        setForm({ ...form, accentColor: e.target.value })
                      }
                      className="flex-1 font-mono text-xs"
                      placeholder="#1e3a6e"
                    />
                  </div>
                </div>

                <Separator />

                <Button
                  type="submit"
                  className="gap-1.5 w-full sm:w-auto"
                  disabled={updateProfile.isPending || !form.name}
                  data-ocid="admin_settings.save_button"
                >
                  <Save className="h-4 w-4" />
                  {updateProfile.isPending ? "Saving..." : "Save Settings"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Attendance Rules */}
        <Card className="border-border shadow-subtle">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <Sliders className="h-4 w-4 text-primary" />
              Attendance Rules
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Minimum Attendance Threshold (%)
              </Label>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  min="50"
                  max="100"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-24 font-mono"
                  data-ocid="admin_settings.threshold_input"
                />
                <div className="flex-1">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-smooth"
                      style={{ width: `${threshold}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Students below {threshold}% will be highlighted with an
                    alert
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-md bg-amber-50/60 border border-amber-200">
              <span className="text-amber-600 text-sm">⚠</span>
              <p className="text-xs text-amber-700">
                Default threshold is <strong>{DEFAULT_THRESHOLD}%</strong>. This
                setting affects attendance alerts across all records and
                reports.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5 text-xs"
              onClick={() => {
                localStorage.setItem("attendanceThreshold", String(threshold));
                toast.success(`Threshold set to ${threshold}%`);
              }}
              data-ocid="admin_settings.save_threshold_button"
            >
              <Save className="h-3.5 w-3.5" />
              Save Threshold
            </Button>
          </CardContent>
        </Card>

        {/* Header Preview */}
        {(profile || form.name) && (
          <Card
            className="border-border shadow-subtle"
            data-ocid="admin_settings.preview_card"
          >
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-sm text-muted-foreground">
                Dashboard Header Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="rounded-lg border border-border overflow-hidden">
                {/* Mock branding stripe */}
                <div
                  className="px-4 py-2 flex items-center gap-2"
                  style={{
                    backgroundColor:
                      form.accentColor || profile?.accentColor || "#1e3a6e",
                  }}
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-white/20 overflow-hidden shrink-0">
                    {effectiveLogoUrl ? (
                      <img
                        src={effectiveLogoUrl}
                        alt="Logo"
                        className="h-5 w-5 object-cover"
                      />
                    ) : (
                      <GraduationCap className="h-3 w-3 text-white" />
                    )}
                  </div>
                  <span className="text-white font-display text-xs font-semibold truncate">
                    {form.name || profile?.name || "Institution Name"}
                  </span>
                  <span className="ml-auto text-white/60 text-[10px] hidden sm:block truncate">
                    {form.address || profile?.address || "Address"}
                  </span>
                </div>
                {/* Mock nav bar */}
                <div className="bg-card px-4 py-2.5 flex items-center gap-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-primary/10" />
                    <div className="h-3 w-20 rounded bg-muted" />
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-muted" />
                    <div className="h-3 w-12 rounded bg-muted" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                This is how your branding appears in the app header
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
