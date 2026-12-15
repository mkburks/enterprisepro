import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { Building2, CheckCircle, Clock, User } from "lucide-react";

interface ClientSetupWelcomeProps {
  invitationToken: string;
  onNext: () => void;
}

interface InvitationData {
  client_email: string;
  client_company_name: string | null;
  expires_at: string;
  status: string;
}

const ClientSetupWelcome = ({ invitationToken, onNext }: ClientSetupWelcomeProps) => {
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInvitation = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setError("Client setup is unavailable: this deployment has no backend configured.");
      setIsLoading(false);
      return;
    }

    try {
      // Validates the token server-side and marks a pending invitation as in progress.
      const { data, error } = await supabase.rpc("start_client_setup", { p_token: invitationToken });
      if (error) throw error;

      const row = data?.[0];
      if (!row) throw new Error("not found");

      if (new Date(row.expires_at) < new Date()) {
        setError("This invitation has expired. Please contact your service provider for a new setup link.");
        return;
      }

      if (row.status === "completed") {
        setError(
          "This setup has already been completed. Please contact your service provider if you need assistance.",
        );
        return;
      }

      setInvitation(row);
    } catch (err) {
      console.error("Error fetching invitation:", err);
      setError("Invalid or expired invitation link. Please contact your service provider.");
    } finally {
      setIsLoading(false);
    }
  }, [invitationToken]);

  useEffect(() => {
    fetchInvitation();
  }, [fetchInvitation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="text-red-500 mb-4">
              <Clock className="h-12 w-12 mx-auto" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Setup Unavailable</h2>
            <p className="text-gray-600">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 h-16 w-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Welcome to Your Portal Setup</CardTitle>
          <CardDescription className="text-lg">Let's get your client portal configured and ready to use</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <User className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium">Setup Details</h3>
            </div>
            <p className="text-sm text-gray-600">Email: {invitation?.client_email}</p>
            {invitation?.client_company_name && (
              <p className="text-sm text-gray-600">Company: {invitation.client_company_name}</p>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-lg">What we'll cover in this setup:</h3>
            <div className="grid gap-3">
              {[
                "Company details and contact information",
                "Portal customization and branding",
                "Service agreements and terms",
                "Initial document setup",
                "Next steps and project overview",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Button onClick={onNext} size="lg" className="w-full sm:w-auto">
              Start Setup Process
            </Button>
            <p className="text-sm text-gray-500 mt-2">This process typically takes 10-15 minutes to complete</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientSetupWelcome;
