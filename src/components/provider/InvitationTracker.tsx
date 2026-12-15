import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, Clock, CheckCircle, XCircle, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Invitation {
  id: string;
  client_email: string;
  client_company_name: string | null;
  invitation_token: string;
  status: string | null;
  expires_at: string;
  created_at: string;
}

const statusBadge = (status: string | null) => {
  switch (status) {
    case "pending":
      return (
        <Badge variant="outline" className="text-yellow-600">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>
      );
    case "in_progress":
      return (
        <Badge variant="outline" className="text-blue-600">
          <Eye className="h-3 w-3 mr-1" />
          In Progress
        </Badge>
      );
    case "completed":
      return (
        <Badge variant="outline" className="text-green-600">
          <CheckCircle className="h-3 w-3 mr-1" />
          Completed
        </Badge>
      );
    case "expired":
      return (
        <Badge variant="outline" className="text-red-600">
          <XCircle className="h-3 w-3 mr-1" />
          Expired
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const isExpired = (expiresAt: string) => new Date(expiresAt) < new Date();

const InvitationTracker = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchInvitations = useCallback(async () => {
    if (!user) return;
    try {
      // Row-level security already limits rows to this provider; the filter makes it explicit.
      const { data, error } = await supabase
        .from("client_invitations")
        .select("id, client_email, client_company_name, invitation_token, status, expires_at, created_at")
        .eq("provider_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setInvitations(data || []);
    } catch (error) {
      console.error("Error fetching invitations:", error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchInvitations();
  }, [fetchInvitations]);

  const copySetupLink = (token: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/client-setup/${token}`);
    toast({ title: "Link copied!", description: "Setup link has been copied to clipboard" });
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">Loading invitations...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Client Setup Invitations</CardTitle>
        <CardDescription>Track the status of client portal setup invitations</CardDescription>
      </CardHeader>
      <CardContent>
        {invitations.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            No invitations sent yet. Create your first client setup link in the Send Invitation tab.
          </div>
        ) : (
          <div className="space-y-4">
            {invitations.map((invitation) => (
              <div key={invitation.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium">{invitation.client_company_name || invitation.client_email}</h3>
                    {statusBadge(
                      isExpired(invitation.expires_at) && invitation.status !== "completed" ? "expired" : invitation.status,
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{invitation.client_email}</p>
                  <p className="text-xs text-gray-500">
                    Created: {new Date(invitation.created_at).toLocaleDateString()} • Expires:{" "}
                    {new Date(invitation.expires_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copySetupLink(invitation.invitation_token)}
                    disabled={isExpired(invitation.expires_at) || invitation.status === "completed"}
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy Link
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default InvitationTracker;
