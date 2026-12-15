import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Building2, Users, Shield, Zap, Eye, Send, BarChart3, LogOut } from "lucide-react";

const Dashboard = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  EnterprisePro Dashboard
                </h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                <Users className="h-3 w-3 mr-1" />
                Active
              </Badge>
              <Button variant="outline" size="sm" onClick={() => signOut()}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with common tasks and explore the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link to="/provider-dashboard">
                  <Button className="h-20 w-full flex-col" variant="outline">
                    <Send className="h-6 w-6 mb-2 text-blue-600" />
                    Client Portal Setup
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button className="h-20 w-full flex-col" variant="outline">
                    <Eye className="h-6 w-6 mb-2 text-green-600" />
                    View Demo
                  </Button>
                </Link>
                <Button className="h-20 w-full flex-col" variant="outline">
                  <Shield className="h-6 w-6 mb-2 text-red-600" />
                  Compliance Hub
                </Button>
                <Button className="h-20 w-full flex-col" variant="outline">
                  <BarChart3 className="h-6 w-6 mb-2 text-purple-600" />
                  Analytics
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Features Overview */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Client Portal Management
                </CardTitle>
                <CardDescription>Send setup links to clients and track their onboarding progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Active Invitations</span>
                    <Badge variant="outline">0</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Completed Setups</span>
                    <Badge variant="outline">0</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Pending Reviews</span>
                    <Badge variant="outline">0</Badge>
                  </div>
                </div>
                <Link to="/provider-dashboard">
                  <Button className="w-full mt-4" variant="outline">
                    Manage Client Portals
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-green-600" />
                  Compliance & Security
                </CardTitle>
                <CardDescription>Monitor compliance status and security protocols</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm">HIPAA Compliance</span>
                    <Badge className="bg-green-100 text-green-700">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm">SOC 2 Type II</span>
                    <Badge className="bg-blue-100 text-blue-700">Certified</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <span className="text-sm">GDPR Compliance</span>
                    <Badge className="bg-yellow-100 text-yellow-700">Monitoring</Badge>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  View Compliance Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-600" />
                System Status
              </CardTitle>
              <CardDescription>Current system health and performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">99.9%</div>
                  <p className="text-sm text-gray-600">Uptime</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">&lt; 100ms</div>
                  <p className="text-sm text-gray-600">Response Time</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">0</div>
                  <p className="text-sm text-gray-600">Active Issues</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">All Clear</div>
                  <p className="text-sm text-gray-600">Security Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
