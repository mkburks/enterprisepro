import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Mail, Calendar, FileText, Users, ArrowRight, type LucideIcon } from "lucide-react";

interface SetupCompletionProps {
  invitationToken: string;
}

interface ClientSummary {
  company_name: string;
  industry: string | null;
  contact_name: string;
  contact_email: string;
  brand_color: string | null;
}

interface NextStep {
  id: number;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  estimatedTime: string;
  dueDate: string;
  icon: LucideIcon;
}

// Default next steps. Provider-specific templates (provider_standards) are on the roadmap.
const NEXT_STEPS: NextStep[] = [
  {
    id: 1,
    title: "Initial Consultation Call",
    description: "Schedule a 30-minute discovery call to review your setup and discuss immediate priorities",
    priority: "high",
    estimatedTime: "30 minutes",
    dueDate: "Within 2 business days",
    icon: Calendar,
  },
  {
    id: 2,
    title: "Document Review & Analysis",
    description: "Our team will review any initial documents and prepare a comprehensive analysis",
    priority: "medium",
    estimatedTime: "2-3 hours",
    dueDate: "Within 1 week",
    icon: FileText,
  },
  {
    id: 3,
    title: "Project Kickoff Meeting",
    description: "Full team meeting to align on goals, timelines, and establish communication protocols",
    priority: "medium",
    estimatedTime: "1 hour",
    dueDate: "Within 1 week",
    icon: Users,
  },
  {
    id: 4,
    title: "Compliance Assessment",
    description: "Industry-specific compliance review and gap analysis based on your sector requirements",
    priority: "high",
    estimatedTime: "3-4 hours",
    dueDate: "Within 2 weeks",
    icon: CheckCircle,
  },
];

const priorityBadge = (priority: NextStep["priority"]) => {
  switch (priority) {
    case "high":
      return <Badge className="bg-red-100 text-red-700">High Priority</Badge>;
    case "medium":
      return <Badge className="bg-yellow-100 text-yellow-700">Medium Priority</Badge>;
    default:
      return <Badge className="bg-green-100 text-green-700">Low Priority</Badge>;
  }
};

const SetupCompletion = ({ invitationToken }: SetupCompletionProps) => {
  const { toast } = useToast();
  const [clientProfile, setClientProfile] = useState<ClientSummary | null>(null);
  const finished = useRef(false);

  useEffect(() => {
    if (finished.current) return;
    finished.current = true;

    (async () => {
      // Marks the invitation and onboarding complete, then returns the summary.
      const { data, error } = await supabase.rpc("finish_client_setup", { p_token: invitationToken });
      if (error) {
        console.error("Error completing setup:", error);
        toast({ title: "Error", description: "We couldn't finish your setup. Please try again.", variant: "destructive" });
        return;
      }
      setClientProfile(data?.[0] ?? null);
      toast({ title: "Setup completed successfully!", description: "Your service provider can now see your setup." });
    })();
  }, [invitationToken, toast]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-green-900 mb-2">Portal Setup Complete!</h1>
            <p className="text-green-700 mb-4">
              Congratulations! Your client portal has been configured. Your service provider will be in touch soon.
            </p>
            {clientProfile && (
              <div className="inline-flex items-center gap-2 text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full">
                <Mail className="h-4 w-4" />
                Contact on file: {clientProfile.contact_email}
              </div>
            )}
          </CardContent>
        </Card>

        {clientProfile && (
          <Card>
            <CardHeader>
              <CardTitle>Setup Summary</CardTitle>
              <CardDescription>Review of your portal configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900">Company Information</h4>
                    <p className="text-sm text-gray-600">{clientProfile.company_name}</p>
                    <p className="text-sm text-gray-600">{clientProfile.industry}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Primary Contact</h4>
                    <p className="text-sm text-gray-600">{clientProfile.contact_name}</p>
                    <p className="text-sm text-gray-600">{clientProfile.contact_email}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900">Portal Customization</h4>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: clientProfile.brand_color ?? undefined }} />
                      <span className="text-sm text-gray-600">Brand Color: {clientProfile.brand_color}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Setup Status</h4>
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Complete
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>What Happens Next</CardTitle>
            <CardDescription>Your service provider will follow these steps to get your project started</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {NEXT_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Icon className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{step.title}</h4>
                        {priorityBadge(step.priority)}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>⏱️ {step.estimatedTime}</span>
                        <span>📅 {step.dueDate}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="font-semibold text-blue-900 mb-2">Questions or Need Help?</h3>
              <p className="text-blue-700 mb-4">
                Our team is here to support you throughout your journey. Feel free to reach out anytime.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule a Call
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SetupCompletion;
