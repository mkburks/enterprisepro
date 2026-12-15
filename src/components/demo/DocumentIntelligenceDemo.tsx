import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Upload, Zap, CheckCircle, Tag, Calendar, Bot, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExtractedData {
  type: string;
  confidence: number;
  keyData: {
    clientName: string;
    projectValue: string;
    startDate: string;
    endDate: string;
    deliverables: string[];
    keyContacts: string[];
    milestones: string[];
  };
}

// Simulated document processing for the demo. No file is uploaded or read.
const mockDocuments = [
  {
    id: "doc-001",
    name: "Service Agreement - AeroSpace Corp.pdf",
    type: "Contract",
    uploadedAt: "2024-01-15",
    status: "processed",
    automatedActions: [
      { action: "Invoice Created", status: "completed", date: "2024-01-15" },
      { action: "SOPs Assigned", status: "completed", date: "2024-01-15" },
      { action: "Timeline Generated", status: "completed", date: "2024-01-15" },
      { action: "Team Notified", status: "completed", date: "2024-01-15" },
    ],
  },
  {
    id: "doc-002",
    name: "Project Scope - HealthTech Solutions.docx",
    type: "Scope of Work",
    uploadedAt: "2024-01-10",
    status: "processing",
    automatedActions: [],
  },
];

const sampleExtraction: ExtractedData = {
  type: "Service Agreement",
  confidence: 95,
  keyData: {
    clientName: "TechCorp Industries",
    projectValue: "$75,000",
    startDate: "2024-02-01",
    endDate: "2024-05-30",
    deliverables: ["API Integration", "Security Review", "Documentation"],
    keyContacts: ["John Smith (PM)", "Sarah Lee (Technical Lead)"],
    milestones: ["Design Phase", "Development", "Testing", "Deployment"],
  },
};

const DocumentIntelligenceDemo = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [processingDocument, setProcessingDocument] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { toast } = useToast();

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleDocumentUpload = () => {
    setProcessingDocument(true);
    timer.current = setTimeout(() => {
      setProcessingDocument(false);
      setExtractedData(sampleExtraction);
      toast({
        title: "Document Processed Successfully",
        description: "Sample extraction complete. See the AI Insights tab.",
      });
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bot className="h-6 w-6 mr-2 text-blue-600" />
            Document Intelligence System
          </CardTitle>
          <CardDescription>AI-powered document processing with automatic task creation and workflow automation</CardDescription>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upload">Upload & Process</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="automations">Automated Actions</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Document Upload</CardTitle>
              <CardDescription>Upload contracts, agreements, or proposals for AI analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">Drop files here or click to upload</h3>
                <p className="text-gray-600 mb-4">Supports PDF, DOC, DOCX files up to 10MB</p>
                <Button onClick={handleDocumentUpload} disabled={processingDocument}>
                  {processingDocument ? (
                    <>
                      <Zap className="h-4 w-4 mr-2 animate-spin" />
                      Processing with AI...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Process Sample Document
                    </>
                  )}
                </Button>
              </div>

              {processingDocument && (
                <Card className="bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Bot className="h-5 w-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="font-medium">AI Processing Document...</p>
                        <Progress value={33} className="mt-2" />
                      </div>
                    </div>
                    <div className="mt-3 space-y-1 text-sm text-gray-600">
                      <p>✓ Document uploaded and validated</p>
                      <p>⏳ Extracting key information...</p>
                      <p>⏳ Creating automated workflows...</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {extractedData && (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium">Processing Complete</span>
                      </div>
                      <Badge className="bg-green-100 text-green-700">{extractedData.confidence}% Confidence</Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      Document type: <strong>{extractedData.type}</strong> • Key data extracted and automations triggered
                    </p>
                  </CardContent>
                </Card>
              )}

              <div className="space-y-3">
                <h4 className="font-medium">Recent Documents</h4>
                {mockDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">{doc.name}</p>
                        <p className="text-xs text-gray-500">
                          {doc.type} • {doc.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={doc.status === "processed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}
                      >
                        {doc.status}
                      </Badge>
                      <Button size="sm" variant="outline" aria-label={`Open ${doc.name}`}>
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Tag className="h-5 w-5 mr-2 text-green-600" />
                  Extracted Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {extractedData ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Client: {extractedData.keyData.clientName}</p>
                      <p className="text-sm text-gray-600">Value: {extractedData.keyData.projectValue}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Timeline</p>
                      <p className="text-sm text-gray-600">
                        {extractedData.keyData.startDate} → {extractedData.keyData.endDate}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Deliverables</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {extractedData.keyData.deliverables.map((item) => (
                          <Badge key={item} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">Process the sample document to see AI-extracted insights</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-purple-600" />
                  Auto-Generated Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                {extractedData ? (
                  <div className="space-y-3">
                    {extractedData.keyData.milestones.map((milestone) => (
                      <div key={milestone} className="flex items-center space-x-3">
                        <div className="h-2 w-2 bg-purple-600 rounded-full" />
                        <span className="text-sm">{milestone}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">Timeline will appear after document processing</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-600" />
                Automated Workflows
              </CardTitle>
              <CardDescription>Actions triggered automatically after document processing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDocuments[0].automatedActions.map((action) => (
                  <div key={action.action} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-sm">{action.action}</p>
                        <p className="text-xs text-gray-500">Completed on {action.date}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-700">Complete</Badge>
                  </div>
                ))}

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-2">Next Document Processing Will:</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• Extract key dates and create calendar events</li>
                    <li>• Assign relevant SOPs to team members</li>
                    <li>• Generate invoices based on contract terms</li>
                    <li>• Notify stakeholders of next steps</li>
                    <li>• Update client portal with new information</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DocumentIntelligenceDemo;
