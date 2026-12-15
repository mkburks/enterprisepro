import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Palette, Upload, Eye } from "lucide-react";

interface PortalCustomizationProps {
  invitationToken: string;
  onNext: () => void;
  onBack: () => void;
}

const MAX_LOGO_BYTES = 2 * 1024 * 1024;

const colorPresets = [
  { name: "Blue", value: "#3B82F6" },
  { name: "Green", value: "#10B981" },
  { name: "Purple", value: "#8B5CF6" },
  { name: "Red", value: "#EF4444" },
  { name: "Orange", value: "#F59E0B" },
  { name: "Pink", value: "#EC4899" },
  { name: "Teal", value: "#14B8A6" },
  { name: "Indigo", value: "#6366F1" },
];

const PortalCustomization = ({ invitationToken, onNext, onBack }: PortalCustomizationProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [brandColor, setBrandColor] = useState("#3B82F6");
  const [logoUrl, setLogoUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_LOGO_BYTES) {
      toast({ title: "Logo too large", description: "Please choose an image under 2 MB.", variant: "destructive" });
      return;
    }

    // Stored as a data URL for now. Production would upload to Supabase Storage instead.
    const reader = new FileReader();
    reader.onload = (e) => setLogoUrl(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase.rpc("save_portal_customization", {
        p_token: invitationToken,
        p_brand_color: brandColor,
        p_logo_url: logoUrl || undefined,
      });
      if (error) throw error;

      toast({
        title: "Portal customization saved!",
        description: "Your branding preferences have been applied.",
      });

      onNext();
    } catch (error) {
      console.error("Error saving customization:", error);
      toast({
        title: "Error",
        description: "Failed to save customization. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-6 w-6" />
            Portal Customization
          </CardTitle>
          <CardDescription>Customize your portal's appearance to match your brand</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Logo Upload */}
            <div className="space-y-2">
              <Label>Company Logo</Label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden">
                  {logoUrl ? (
                    <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <Upload className="h-8 w-8 text-gray-400" />
                  )}
                </div>
                <div>
                  <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    Upload Logo
                  </Button>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </div>

            {/* Brand Color */}
            <div className="space-y-2">
              <Label>Brand Color</Label>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg border-2 border-gray-300" style={{ backgroundColor: brandColor }} />
                <Input
                  type="color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="w-20 h-12"
                />
                <span className="text-sm text-gray-600">{brandColor}</span>
              </div>
            </div>

            {/* Color Presets */}
            <div className="space-y-2">
              <Label>Quick Color Presets</Label>
              <div className="grid grid-cols-4 gap-2">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    className={`p-2 rounded-lg border-2 transition-all ${
                      brandColor === preset.value
                        ? "border-gray-800 ring-2 ring-gray-200"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                    onClick={() => setBrandColor(preset.value)}
                  >
                    <div className="w-full h-8 rounded" style={{ backgroundColor: preset.value }} />
                    <p className="text-xs mt-1">{preset.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </Label>
              <div className="p-4 border rounded-lg bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: brandColor }}
                  >
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-white text-sm font-bold">LOGO</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">Your Portal</h3>
                    <p className="text-sm text-gray-600">Welcome to your customized portal</p>
                  </div>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: brandColor, opacity: 0.3 }} />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Back
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Continue"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PortalCustomization;
