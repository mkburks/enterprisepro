import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { FileText, Shield } from "lucide-react";

interface AgreementAcceptanceProps {
  invitationToken: string;
  onNext: () => void;
  onBack: () => void;
}

type AgreementKey = "serviceAgreement" | "privacyPolicy" | "dataProcessing";

// Placeholder terms for the prototype. Replace with your own reviewed legal text.
const AGREEMENTS: { key: AgreementKey; label: string; title: string; icon?: boolean; paragraphs: [string, string][] }[] = [
  {
    key: "serviceAgreement",
    label: "I accept the Service Agreement",
    title: "Service Agreement",
    paragraphs: [
      ["", "This Service Agreement governs your use of our client portal and related services."],
      ["1. Service Provision:", "We will provide you with access to our client portal and related services as outlined in your service package."],
      ["2. Responsibilities:", "You are responsible for maintaining the confidentiality of your account information and for all activities under your account."],
      ["3. Data Security:", "We implement security measures to protect your data."],
      ["4. Support:", "Technical support will be provided during business hours with response times as specified in your service level agreement."],
      ["5. Termination:", "Either party may terminate this agreement with 30 days written notice."],
    ],
  },
  {
    key: "privacyPolicy",
    label: "I accept the Privacy Policy",
    title: "Privacy Policy",
    paragraphs: [
      ["", "This Privacy Policy describes how we collect, use, and protect your personal information."],
      ["Information Collection:", "We collect information you provide directly, such as when you create an account or contact us."],
      ["Use of Information:", "We use your information to provide services, communicate with you, and improve our offerings."],
      ["Data Protection:", "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction."],
      ["Third Party Sharing:", "We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this policy."],
      ["Your Rights:", "You have the right to access, update, or delete your personal information at any time."],
    ],
  },
  {
    key: "dataProcessing",
    label: "I consent to data processing activities",
    title: "Data Processing Consent",
    icon: true,
    paragraphs: [
      ["", "By providing consent, you agree to our data processing activities necessary for service delivery."],
      ["Processing Activities:", "We process your data for account management, service delivery, communication, and compliance purposes."],
      ["Legal Basis:", "We process your data based on your consent, contractual necessity, and legitimate business interests."],
      ["Data Retention:", "We retain your data only for as long as necessary to provide services and comply with legal obligations."],
      ["Your Rights:", "You have the right to withdraw consent, request access to your data, and request deletion in accordance with applicable law."],
    ],
  },
];

const AgreementAcceptance = ({ invitationToken, onNext, onBack }: AgreementAcceptanceProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [agreements, setAgreements] = useState<Record<AgreementKey, boolean>>({
    serviceAgreement: false,
    privacyPolicy: false,
    dataProcessing: false,
  });

  const allAgreementsAccepted = Object.values(agreements).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!allAgreementsAccepted) {
      toast({
        title: "Please accept all agreements",
        description: "You must accept all terms and agreements to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.rpc("complete_setup_step", { p_token: invitationToken, p_step: 4 });
      if (error) throw error;

      toast({ title: "Agreements accepted!", description: "Moving to initial setup." });
      onNext();
    } catch (error) {
      console.error("Error accepting agreements:", error);
      toast({
        title: "Error",
        description: "Failed to accept agreements. Please try again.",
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
            <FileText className="h-6 w-6" />
            Service Agreement & Terms
          </CardTitle>
          <CardDescription>
            Please review and accept the following agreements to continue with your portal setup
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {AGREEMENTS.map((a) => (
              <div key={a.key} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={a.key}
                    checked={agreements[a.key]}
                    onCheckedChange={(checked) => setAgreements((prev) => ({ ...prev, [a.key]: checked === true }))}
                  />
                  <label htmlFor={a.key} className="text-sm font-medium leading-none">
                    {a.label}
                  </label>
                </div>
                <Card className="border-gray-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {a.icon && <Shield className="h-5 w-5" />}
                      {a.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-40">
                      <div className="text-sm text-gray-600 space-y-2">
                        {a.paragraphs.map(([lead, text]) => (
                          <p key={text}>
                            {lead && <strong>{lead} </strong>}
                            {text}
                          </p>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            ))}

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Back
              </Button>
              <Button type="submit" disabled={isLoading || !allAgreementsAccepted}>
                {isLoading ? "Processing..." : "Accept & Continue"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AgreementAcceptance;
