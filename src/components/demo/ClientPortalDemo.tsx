import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, FileText, Play, MessageCircle, Download, Shield, Calendar, AlertCircle } from "lucide-react";
import { mockClients } from "@/data/mockData";

interface ClientPortalDemoProps {
  clientId: string;
}

const statusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-700";
    case "in-progress":
      return "bg-blue-100 text-blue-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const priorityColor = (priority: string) => {
  switch (priority) {
    case "critical":
      return "text-red-600";
    case "high":
      return "text-orange-600";
    case "medium":
      return "text-yellow-600";
    case "low":
      return "text-green-600";
    default:
      return "text-gray-600";
  }
};

const ClientPortalDemo = ({ clientId }: ClientPortalDemoProps) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const client = mockClients.find((c) => c.id === clientId) || mockClients[0];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl overflow-hidden border">
      <header className="border-b bg-white/90 backdrop-blur-sm">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: client.portal.brandColor }}
              >
                {client.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-bold">{client.name}</h1>
                <p className="text-sm text-gray-600">{client.portal.welcomeMessage}</p>
              </div>
            </div>
            <Badge className={`${statusColor(client.status)} border-0`}>
              {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
            </Badge>
          </div>
        </div>
      </header>

      <div className="px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="sops">My SOPs</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" style={{ color: client.portal.brandColor }} />
                  Client Snapshot
                </CardTitle>
                <CardDescription>Your current project status and next steps</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold" style={{ color: client.portal.brandColor }}>
                      {client.onboardingProgress}%
                    </div>
                    <p className="text-sm text-gray-600">Onboarding Complete</p>
                    <Progress value={client.onboardingProgress} className="mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {client.assignedSOPs.filter((sop) => sop.status === "completed").length}
                    </div>
                    <p className="text-sm text-gray-600">SOPs Completed</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{client.contracts.length}</div>
                    <p className="text-sm text-gray-600">Active Contracts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {client.assignedSOPs.filter((sop) => sop.status !== "completed").length === 0 && (
                    <p className="text-sm text-gray-500">All SOPs are complete. Nice work!</p>
                  )}
                  {client.assignedSOPs
                    .filter((sop) => sop.status !== "completed")
                    .slice(0, 3)
                    .map((sop) => (
                      <div key={sop.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <AlertCircle className={`h-4 w-4 ${priorityColor(sop.priority)}`} />
                          <div>
                            <p className="font-medium text-sm">{sop.title}</p>
                            <p className="text-xs text-gray-500">Due: {sop.dueDate}</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => setActiveTab("sops")}>
                          Continue
                        </Button>
                      </div>
                    ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Assistant</CardTitle>
                  <CardDescription>Ask me anything about your project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {["What's my next task?", "Where am I stuck?", "Show project timeline"].map((q) => (
                      <Button key={q} variant="outline" className="w-full justify-start">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        {q}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sops" className="space-y-6">
            <div className="grid gap-6">
              {client.assignedSOPs.map((sop) => (
                <Card key={sop.id} className="border-0 shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          {sop.status === "completed" ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                          ) : (
                            <Clock className="h-5 w-5 text-blue-600 mr-2" />
                          )}
                          {sop.title}
                        </CardTitle>
                        <CardDescription>
                          {sop.category} • Due: {sop.dueDate}
                        </CardDescription>
                      </div>
                      <Badge className={statusColor(sop.status)}>{sop.status.replace("-", " ")}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>{sop.progress}%</span>
                        </div>
                        <Progress value={sop.progress} />
                      </div>

                      <div className="space-y-2">
                        {sop.steps.map((step) => (
                          <div key={step.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                            {step.completed ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
                            )}
                            <span className={`text-sm ${step.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                              {step.title}
                            </span>
                          </div>
                        ))}
                      </div>

                      {sop.status !== "completed" && (
                        <Button className="w-full mt-4" style={{ backgroundColor: client.portal.brandColor }}>
                          Continue SOP
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <div className="grid gap-4">
              {client.contracts.map((contract) => (
                <Card key={contract.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div>
                          <h3 className="font-semibold">{contract.title}</h3>
                          <p className="text-sm text-gray-600">
                            {contract.type} • Signed: {contract.signedDate} • Value: {contract.value}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-green-100 text-green-700">Signed</Badge>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="training" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Industry-Specific Training</CardTitle>
                  <CardDescription>Curated content for {client.industry}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { title: "ITAR Fundamentals", meta: "45 min • Compliance", color: "text-blue-600" },
                    { title: "Export Control Best Practices", meta: "30 min • Compliance", color: "text-green-600" },
                  ].map((course) => (
                    <div key={course.title} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Play className={`h-8 w-8 ${course.color}`} />
                        <div>
                          <h4 className="font-medium">{course.title}</h4>
                          <p className="text-sm text-gray-600">{course.meta}</p>
                        </div>
                      </div>
                      <Button size="sm">Watch</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Training Completion</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} />
                    </div>
                    <div className="text-center pt-4">
                      <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">2 hours of training completed this month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClientPortalDemo;
