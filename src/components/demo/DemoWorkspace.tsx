import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Users, Shield, Zap, Eye, Play, BarChart3, Bot, MessageCircle, FileText, ArrowLeft } from "lucide-react";
import ClientPortalDemo from "./ClientPortalDemo";
import ComplianceAuditDemo from "./ComplianceAuditDemo";
import AutomationFlowDemo from "./AutomationFlowDemo";
import DocumentIntelligenceDemo from "./DocumentIntelligenceDemo";
import MessagingSystemDemo from "./MessagingSystemDemo";
import { mockClients } from "@/data/mockData";

// Tailwind needs full class names in source, so the gradient classes are listed explicitly.
const TAB_STYLES: Record<string, string> = {
  overview:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-blue-50 transition-all duration-200 rounded-lg font-medium",
  "client-portal":
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-green-50 transition-all duration-200 rounded-lg font-medium",
  compliance:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-red-50 transition-all duration-200 rounded-lg font-medium",
  automation:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-yellow-50 transition-all duration-200 rounded-lg font-medium",
  documents:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-cyan-50 transition-all duration-200 rounded-lg font-medium",
  messaging:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-emerald-50 transition-all duration-200 rounded-lg font-medium",
  analytics:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-purple-50 transition-all duration-200 rounded-lg font-medium",
};

const TABS: [string, string][] = [
  ["overview", "Demo Overview"],
  ["client-portal", "Client Portal"],
  ["compliance", "Compliance Audit"],
  ["automation", "Live Automation"],
  ["documents", "Document AI"],
  ["messaging", "Messaging"],
  ["analytics", "Analytics"],
];

const DemoWorkspace = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedClient, setSelectedClient] = useState("aerospace-corp-001");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex min-w-0 items-center space-x-4">
              <div className="h-10 w-10 shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-base sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  EnterprisePro Demo Workspace
                </div>
                <p className="hidden sm:block text-sm text-gray-600">Interactive demo with fictional sample clients</p>
              </div>
            </Link>
            <div className="flex items-center space-x-3">
              <Badge className="hidden sm:inline-flex bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                <Play className="h-3 w-3 mr-1" />
                Live Demo
              </Badge>
              <Link to="/">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid h-auto w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1 mb-8 bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-lg border border-gray-200">
            {TABS.map(([value, label]) => (
              <TabsTrigger key={value} value={value} className={TAB_STYLES[value]}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
              {[
                { icon: Users, color: "text-blue-600", value: String(mockClients.length), label: "Demo Clients" },
                { icon: Shield, color: "text-green-600", value: "5", label: "Compliance Types" },
                { icon: Zap, color: "text-yellow-600", value: "3", label: "Active Automations" },
                { icon: Bot, color: "text-cyan-600", value: "247", label: "Documents Processed" },
                { icon: MessageCircle, color: "text-emerald-600", value: "1.2K", label: "Messages Sent" },
                { icon: BarChart3, color: "text-purple-600", value: "100%", label: "Platform Coverage" },
              ].map(({ icon: Icon, color, value, label }) => (
                <Card key={label} className="text-center hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <Icon className={`h-8 w-8 ${color} mx-auto mb-2`} />
                    <div className="text-2xl font-bold">{value}</div>
                    <p className="text-sm text-gray-600">{label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-blue-600" />
                    Interactive Client Portals
                  </CardTitle>
                  <CardDescription>Explore auto-generated, branded client portals with sample data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {mockClients.map((client) => (
                      <div key={client.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center space-x-3">
                          <div
                            className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                            style={{ backgroundColor: client.portal.brandColor }}
                          >
                            {client.name.substring(0, 2)}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{client.name}</p>
                            <p className="text-xs text-gray-500">{client.industry}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedClient(client.id);
                            setActiveTab("client-portal");
                          }}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Portal
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-green-600" />
                    Enterprise Compliance
                  </CardTitle>
                  <CardDescription>Comprehensive audit logs with industry-specific compliance tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { tag: "ITAR", label: "Aerospace Export Control", events: "2 events today", bg: "bg-red-50", badge: "bg-red-100 text-red-700" },
                      { tag: "HIPAA", label: "Healthcare Privacy", events: "1 event today", bg: "bg-green-50", badge: "bg-green-100 text-green-700" },
                      { tag: "DoD", label: "Defense Standards", events: "1 event today", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700" },
                    ].map((row) => (
                      <div key={row.tag} className={`flex items-center justify-between p-3 ${row.bg} rounded-lg`}>
                        <div className="flex items-center space-x-2">
                          <Badge className={row.badge}>{row.tag}</Badge>
                          <span className="text-sm">{row.label}</span>
                        </div>
                        <span className="text-xs text-gray-500">{row.events}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline" onClick={() => setActiveTab("compliance")}>
                    View Full Audit Log
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bot className="h-5 w-5 mr-2 text-cyan-600" />
                    Document Intelligence
                  </CardTitle>
                  <CardDescription>AI-powered document processing with automatic workflow generation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-cyan-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-cyan-600" />
                        <span className="text-sm">Contracts Processed</span>
                      </div>
                      <span className="text-sm font-medium">23 this week</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Auto-Generated Tasks</span>
                      </div>
                      <span className="text-sm font-medium">147 total</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">Processing Accuracy</span>
                      </div>
                      <span className="text-sm font-medium">96.5%</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline" onClick={() => setActiveTab("documents")}>
                    View Document AI
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2 text-emerald-600" />
                    Secure Messaging
                  </CardTitle>
                  <CardDescription>Internal communication with AI-powered conversation insights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-emerald-600" />
                        <span className="text-sm">Active Conversations</span>
                      </div>
                      <span className="text-sm font-medium">12 threads</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">AI Summaries Generated</span>
                      </div>
                      <span className="text-sm font-medium">34 today</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">Secure File Transfers</span>
                      </div>
                      <span className="text-sm font-medium">89 files</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline" onClick={() => setActiveTab("messaging")}>
                    Open Messages
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Demo Quick Actions</CardTitle>
                <CardDescription>Jump to different parts of the platform demo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
                  {[
                    { to: "automation", icon: Zap, color: "text-yellow-600", label: "Watch Live Automation" },
                    { to: "client-portal", icon: Users, color: "text-blue-600", label: "Explore Client Portal" },
                    { to: "documents", icon: Bot, color: "text-cyan-600", label: "Document Intelligence" },
                    { to: "messaging", icon: MessageCircle, color: "text-emerald-600", label: "Secure Messaging" },
                    { to: "analytics", icon: BarChart3, color: "text-purple-600", label: "View Analytics" },
                  ].map(({ to, icon: Icon, color, label }) => (
                    <Button key={to} className="h-20 flex-col" variant="outline" onClick={() => setActiveTab(to)}>
                      <Icon className={`h-6 w-6 mb-2 ${color}`} />
                      {label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="client-portal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Demo Client Portal</CardTitle>
                <CardDescription>Choose a client to explore their branded portal experience</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={selectedClient} onValueChange={setSelectedClient}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a client" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        <div className="flex items-center space-x-2">
                          <div className="h-4 w-4 rounded-full" style={{ backgroundColor: client.portal.brandColor }} />
                          <span>
                            {client.name} - {client.industry}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
            <ClientPortalDemo clientId={selectedClient} />
          </TabsContent>

          <TabsContent value="compliance">
            <ComplianceAuditDemo />
          </TabsContent>

          <TabsContent value="automation">
            <AutomationFlowDemo />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentIntelligenceDemo />
          </TabsContent>

          <TabsContent value="messaging">
            <MessagingSystemDemo />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-6 w-6 mr-2 text-purple-600" />
                  Demo Analytics Dashboard
                </CardTitle>
                <CardDescription>Sample insights from demo workspace activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-24 w-24 text-purple-600 mx-auto mb-6" />
                  <h3 className="text-xl font-semibold mb-2">Advanced Analytics Coming Soon</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Custom KPI dashboards with drag-and-drop widgets, real-time metrics, and export capabilities for
                    comprehensive business intelligence.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    <div className="p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">95%</div>
                      <p className="text-sm text-gray-600">Client Satisfaction</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">2.3x</div>
                      <p className="text-sm text-gray-600">Faster Onboarding</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">$2.4M</div>
                      <p className="text-sm text-gray-600">Revenue Tracked</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DemoWorkspace;
