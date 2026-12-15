import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Users, Target } from "lucide-react";

interface InitialSetupProps {
  invitationToken: string;
  onNext: () => void;
  onBack: () => void;
}

// Note: the answers on this screen are not stored yet (see "Roadmap" in the README).
const InitialSetup = ({ invitationToken, onNext, onBack }: InitialSetupProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    projectGoals: "",
    keyStakeholders: "",
    initialDocuments: "",
    priorityItems: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase.rpc("complete_setup_step", { p_token: invitationToken, p_step: 5 });
      if (error) throw error;

      toast({ title: "Initial setup completed!", description: "Moving to completion and next steps." });
      onNext();
    } catch (error) {
      console.error("Error completing initial setup:", error);
      toast({
        title: "Error",
        description: "Failed to complete initial setup. Please try again.",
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
            <Target className="h-6 w-6" />
            Initial Setup
          </CardTitle>
          <CardDescription>Help us understand your project goals and initial requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="projectGoals">
                <Target className="h-4 w-4 inline mr-2" />
                Project Goals & Objectives
              </Label>
              <Textarea
                id="projectGoals"
                placeholder="Describe your main project goals and what you hope to achieve..."
                value={formData.projectGoals}
                onChange={(e) => setFormData({ ...formData, projectGoals: e.target.value })}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keyStakeholders">
                <Users className="h-4 w-4 inline mr-2" />
                Key Stakeholders & Team Members
              </Label>
              <Textarea
                id="keyStakeholders"
                placeholder="List key team members who will be involved in this project..."
                value={formData.keyStakeholders}
                onChange={(e) => setFormData({ ...formData, keyStakeholders: e.target.value })}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="initialDocuments">
                <FileText className="h-4 w-4 inline mr-2" />
                Initial Documents & Resources
              </Label>
              <Textarea
                id="initialDocuments"
                placeholder="Describe any existing documents, resources, or materials you have..."
                value={formData.initialDocuments}
                onChange={(e) => setFormData({ ...formData, initialDocuments: e.target.value })}
                rows={3}
              />
              <div className="mt-2">
                <Button type="button" variant="outline" size="sm" disabled>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
                <p className="text-sm text-gray-500 mt-1">You can upload documents after completing the setup</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priorityItems">Priority Items & Immediate Needs</Label>
              <Textarea
                id="priorityItems"
                placeholder="What are your most urgent priorities or immediate needs..."
                value={formData.priorityItems}
                onChange={(e) => setFormData({ ...formData, priorityItems: e.target.value })}
                rows={3}
              />
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileText className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-blue-900">What happens next?</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      After completing this setup, your service provider will review your information and create a
                      customized project plan with specific next steps tailored to your needs.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Back
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Completing..." : "Complete Setup"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default InitialSetup;
