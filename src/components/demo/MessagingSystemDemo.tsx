import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Send, Paperclip, Bot, Search, MoreVertical, Phone, Video, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Priority = "high" | "medium" | "low";

// Sample conversation for the demo. Messages aren't sent anywhere.
const messageThreads: {
  id: string;
  client: string;
  project: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  priority: Priority;
  participants: string[];
}[] = [
  {
    id: "thread-001",
    client: "AeroSpace Corp",
    project: "ITAR Compliance Project",
    lastMessage: "Thanks for the update on the security audit...",
    timestamp: "2 min ago",
    unread: 2,
    priority: "high",
    participants: ["John Smith", "Sarah Mitchell", "You"],
  },
  {
    id: "thread-002",
    client: "HealthTech Solutions",
    project: "API Integration",
    lastMessage: "The documentation looks great, just one question...",
    timestamp: "1 hour ago",
    unread: 0,
    priority: "medium",
    participants: ["Mike Johnson", "Lisa Chen", "You"],
  },
  {
    id: "thread-003",
    client: "FinanceFlow Inc",
    project: "Compliance Audit",
    lastMessage: "When can we schedule the final review?",
    timestamp: "3 hours ago",
    unread: 1,
    priority: "low",
    participants: ["David Wilson", "You"],
  },
];

const messages = [
  {
    id: "msg-001",
    sender: "John Smith",
    senderRole: "Client PM",
    content:
      "Hi team, I wanted to check on the progress of our ITAR compliance documentation. The audit is scheduled for next month.",
    timestamp: "Today 2:30 PM",
    attachments: [] as { name: string; size: string }[],
  },
  {
    id: "msg-002",
    sender: "You",
    senderRole: "Compliance Specialist",
    content:
      "Hi John! Great timing on checking in. We've completed 85% of the documentation review. I'm attaching the current status report.",
    timestamp: "Today 2:45 PM",
    attachments: [{ name: "ITAR_Status_Report.pdf", size: "2.3 MB" }],
  },
  {
    id: "msg-003",
    sender: "Sarah Mitchell",
    senderRole: "Internal Team Lead",
    content:
      "@john The security protocols have been updated according to the latest requirements. Should be ready for your review by tomorrow.",
    timestamp: "Today 3:10 PM",
    attachments: [],
  },
  {
    id: "msg-004",
    sender: "John Smith",
    senderRole: "Client PM",
    content:
      "Thanks for the update on the security audit. This looks comprehensive. One question - do we need additional clearance documentation for the international team members?",
    timestamp: "Today 3:15 PM",
    attachments: [],
  },
];

const priorityColor = (priority: Priority) => {
  switch (priority) {
    case "high":
      return "bg-red-100 text-red-700";
    case "medium":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-green-100 text-green-700";
  }
};

const MessagingSystemDemo = () => {
  const [selectedThread, setSelectedThread] = useState("thread-001");
  const [newMessage, setNewMessage] = useState("");
  const [showAISummary, setShowAISummary] = useState(false);
  const { toast } = useToast();

  const thread = messageThreads.find((t) => t.id === selectedThread) ?? messageThreads[0];

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    toast({ title: "Message Sent", description: "Demo only: your message was not delivered anywhere." });
    setNewMessage("");
  };

  const handleAISummary = () => {
    setShowAISummary(true);
    toast({ title: "AI Summary Generated", description: "Key points and action items from the conversation." });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageCircle className="h-6 w-6 mr-2 text-blue-600" />
            Internal Messaging System
          </CardTitle>
          <CardDescription>Secure communication between clients and service providers with AI-powered insights</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6 lg:h-[600px]">
        <Card className="lg:col-span-1">
          <CardHeader className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Message Threads</h3>
              <Button size="sm" variant="outline" aria-label="Search threads">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {messageThreads.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  className={`w-full text-left p-4 hover:bg-gray-50 border-l-4 ${
                    selectedThread === t.id ? "bg-blue-50 border-l-blue-500" : "border-l-transparent"
                  }`}
                  onClick={() => setSelectedThread(t.id)}
                >
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-sm">{t.client}</p>
                    {t.unread > 0 && <Badge className="bg-blue-600 text-white text-xs px-2 py-1">{t.unread}</Badge>}
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{t.project}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{t.lastMessage}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">{t.timestamp}</span>
                    <Badge className={`text-xs ${priorityColor(t.priority)}`}>{t.priority}</Badge>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="p-4 border-b">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold">
                  {thread.client} - {thread.project}
                </h3>
                <p className="text-sm text-gray-600">{thread.participants.join(", ")}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline" onClick={handleAISummary}>
                  <Bot className="h-4 w-4 mr-1" />
                  AI Summary
                </Button>
                <Button size="sm" variant="outline" aria-label="Call">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" aria-label="Video call">
                  <Video className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" aria-label="More">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {showAISummary && (
            <div className="p-4 bg-blue-50 border-b">
              <div className="flex items-start space-x-3">
                <Bot className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-2">AI Conversation Summary</h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>
                      <strong>Key Topic:</strong> ITAR compliance documentation progress
                    </p>
                    <p>
                      <strong>Status:</strong> 85% complete, audit scheduled next month
                    </p>
                    <p>
                      <strong>Action Items:</strong> Security protocols review by tomorrow, clarification needed on
                      international team clearance
                    </p>
                    <p>
                      <strong>Next Steps:</strong> Complete documentation review, prepare for audit
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => setShowAISummary(false)} aria-label="Close summary">
                  ×
                </Button>
              </div>
            </div>
          )}

          <CardContent className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {message.sender
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                      <span className="font-medium text-sm">{message.sender}</span>
                      <Badge variant="outline" className="text-xs">
                        {message.senderRole}
                      </Badge>
                      <span className="text-xs text-gray-500">{message.timestamp}</span>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm">{message.content}</p>
                      {message.attachments.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {message.attachments.map((attachment) => (
                            <div key={attachment.name} className="flex flex-wrap items-center gap-2 p-2 bg-white rounded border">
                              <Paperclip className="h-4 w-4 text-gray-500" />
                              <span className="text-sm">{attachment.name}</span>
                              <span className="text-xs text-gray-500">({attachment.size})</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>

          <div className="p-4 border-t">
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <Textarea
                  placeholder="Type your message... Use @name to mention someone"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="min-h-[80px] resize-none"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <Button size="sm" variant="outline" aria-label="Attach file">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button size="sm" onClick={handleSendMessage} aria-label="Send message">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-gray-500">
              <span>Press Enter to send, Shift+Enter for new line</span>
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4" />
                <span>Notifications: On</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MessagingSystemDemo;
