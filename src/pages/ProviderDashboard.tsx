import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ClientInvitationForm from "@/components/provider/ClientInvitationForm";
import InvitationTracker from "@/components/provider/InvitationTracker";
import { Send, Users, BarChart3, Settings, ArrowLeft } from "lucide-react";

const ProviderDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Provider Dashboard
              </h1>
              <p className="text-gray-600">Manage client portal setups and track progress</p>
            </div>
            <Link to="/dashboard">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="send-invitation" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="send-invitation">
              <Send className="h-4 w-4 mr-2" />
              Send Invitation
            </TabsTrigger>
            <TabsTrigger value="track-invitations">
              <Users className="h-4 w-4 mr-2" />
              Track Invitations
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="send-invitation" className="space-y-6">
            <div className="flex flex-col items-center">
              <ClientInvitationForm />
            </div>
          </TabsContent>

          <TabsContent value="track-invitations" className="space-y-6">
            <InvitationTracker />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analytics Dashboard</CardTitle>
                <CardDescription>Track your client onboarding performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-24 w-24 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-xl font-semibold mb-2">Analytics Coming Soon</h3>
                  <p className="text-gray-600">Detailed analytics and reporting for your client onboarding process</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provider Settings</CardTitle>
                <CardDescription>Configure your onboarding standards and templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Settings className="h-24 w-24 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-xl font-semibold mb-2">Settings Coming Soon</h3>
                  <p className="text-gray-600">Customize your onboarding process and next-step templates</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProviderDashboard;
