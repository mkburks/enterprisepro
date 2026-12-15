import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Zap,
  CheckCircle,
  Clock,
  FileText,
  Mail,
  User,
  Calendar,
  DollarSign,
  Play,
  Pause,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { mockAutomationRules } from "@/data/mockData";

type StepStatus = "completed" | "in-progress" | "pending";

interface FlowStep {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  status: StepStatus;
  timestamp: string | null;
}

const contractFlowSteps: FlowStep[] = [
  { id: 1, title: "Contract Signed", description: "Client signs Master Service Agreement", icon: FileText, status: "completed", timestamp: "2024-07-09 14:30" },
  { id: 2, title: "Welcome Email Sent", description: "Automated welcome email with portal access", icon: Mail, status: "completed", timestamp: "2024-07-09 14:31" },
  { id: 3, title: "Client Portal Created", description: "Branded portal auto-generated with company colors", icon: User, status: "completed", timestamp: "2024-07-09 14:32" },
  { id: 4, title: "SOPs Assigned", description: "Industry-specific SOPs added to client dashboard", icon: CheckCircle, status: "in-progress", timestamp: "2024-07-09 14:33" },
  { id: 5, title: "Kickoff Meeting Scheduled", description: "Calendar invite sent for project kickoff", icon: Calendar, status: "pending", timestamp: null },
];

const invoiceFlowSteps: FlowStep[] = [
  { id: 1, title: "SOP Milestone Completed", description: "Client completes Phase 1 requirements", icon: CheckCircle, status: "completed", timestamp: "2024-07-08 16:45" },
  { id: 2, title: "Invoice Auto-Generated", description: "AI creates invoice based on contract terms", icon: DollarSign, status: "completed", timestamp: "2024-07-08 16:46" },
  { id: 3, title: "Invoice Sent to Client", description: "Delivered via email with secure portal link", icon: Mail, status: "completed", timestamp: "2024-07-08 16:47" },
  { id: 4, title: "Payment Reminder Set", description: "Automatic reminder scheduled for 7 days", icon: Clock, status: "in-progress", timestamp: "2024-07-08 16:48" },
];

const statusIcon = (status: StepStatus) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    case "in-progress":
      return <Clock className="h-5 w-5 text-blue-600 animate-pulse" />;
    default:
      return <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />;
  }
};

const AutomationFlowDemo = () => {
  const [activeDemo, setActiveDemo] = useState<"contract-flow" | "invoice-flow">("contract-flow");
  const [flowProgress, setFlowProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Stop the simulation if the user leaves the tab mid-run.
  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const runDemo = () => {
    setIsRunning(true);
    setFlowProgress(0);

    timer.current = setInterval(() => {
      setFlowProgress((prev) => {
        if (prev >= 100) {
          if (timer.current) clearInterval(timer.current);
          setIsRunning(false);
          return 100;
        }
        return prev + 20;
      });
    }, 1000);
  };

  const getStepStatus = (step: FlowStep): StepStatus => {
    if (!isRunning) return step.status;
    const stepProgress = (step.id - 1) * 20;
    if (flowProgress > stepProgress) return "completed";
    if (flowProgress === stepProgress) return "in-progress";
    return "pending";
  };

  const currentSteps = activeDemo === "contract-flow" ? contractFlowSteps : invoiceFlowSteps;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Zap className="h-6 w-6 mr-2 text-yellow-600" />
                Live Automation Workflows
              </CardTitle>
              <CardDescription>Watch automations play out with sample client scenarios</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button
                variant={activeDemo === "contract-flow" ? "default" : "outline"}
                onClick={() => setActiveDemo("contract-flow")}
              >
                Contract Flow
              </Button>
              <Button
                variant={activeDemo === "invoice-flow" ? "default" : "outline"}
                onClick={() => setActiveDemo("invoice-flow")}
              >
                Invoice Flow
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Demo Controls</CardTitle>
          <CardDescription>
            {activeDemo === "contract-flow"
              ? "Simulate a client signing a contract and watch the automation cascade"
              : "Simulate milestone completion triggering automatic invoice generation"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Button
              onClick={runDemo}
              disabled={isRunning}
              className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700"
            >
              {isRunning ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Running Demo...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Run Live Demo
                </>
              )}
            </Button>
            {isRunning && (
              <div className="flex-1 max-w-sm">
                <Progress value={flowProgress} className="h-2" />
                <p className="text-xs text-gray-600 mt-1">Progress: {flowProgress}%</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{activeDemo === "contract-flow" ? "Contract Signature Workflow" : "Invoice Generation Workflow"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {currentSteps.map((step, index) => {
              const status = getStepStatus(step);
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`p-2 rounded-full ${
                        status === "completed" ? "bg-green-100" : status === "in-progress" ? "bg-blue-100" : "bg-gray-100"
                      }`}
                    >
                      {statusIcon(status)}
                    </div>
                    {index < currentSteps.length - 1 && (
                      <div className={`w-0.5 h-16 mt-2 ${status === "completed" ? "bg-green-300" : "bg-gray-200"}`} />
                    )}
                  </div>

                  <div className="flex-1">
                    <Card className={status === "in-progress" ? "ring-2 ring-blue-500 bg-blue-50" : ""}>
                      <CardContent className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h3 className="font-semibold flex items-center">
                            <Icon className="h-4 w-4 mr-2" />
                            {step.title}
                          </h3>
                          <Badge
                            className={
                              status === "completed"
                                ? "bg-green-100 text-green-700"
                                : status === "in-progress"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                            }
                          >
                            {status.replace("-", " ")}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                        {step.timestamp && <p className="text-xs text-gray-500">Completed: {step.timestamp}</p>}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Automation Rules</CardTitle>
          <CardDescription>All automation workflows currently running in your system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAutomationRules.map((rule) => (
              <div key={rule.id} className="flex items-start justify-between gap-3 p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <h3 className="font-semibold">{rule.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Trigger:</span> {rule.trigger}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {rule.actions.map((action) => (
                      <Badge key={action} variant="outline" className="text-xs">
                        {action}
                      </Badge>
                    ))}
                  </div>
                  {rule.lastTriggered && (
                    <p className="text-xs text-gray-500 mt-2">
                      Last triggered: {new Date(rule.lastTriggered).toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={rule.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}>
                    {rule.status}
                  </Badge>
                  <Button variant="ghost" size="sm" aria-label="Rule settings">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomationFlowDemo;
