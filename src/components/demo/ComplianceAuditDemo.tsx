import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Search, Download, Eye, Clock, User, FileText, AlertTriangle } from "lucide-react";
import { mockAuditLogs } from "@/data/mockData";

const ComplianceAuditDemo = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCompliance, setFilterCompliance] = useState("all");
  const [filterAction, setFilterAction] = useState("all");

  const filteredLogs = mockAuditLogs.filter((log) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      log.user.toLowerCase().includes(term) ||
      log.action.toLowerCase().includes(term) ||
      log.resource.toLowerCase().includes(term);

    const matchesCompliance =
      filterCompliance === "all" ||
      (log.complianceFlag && log.complianceFlag.toLowerCase() === filterCompliance.toLowerCase());

    const matchesAction = filterAction === "all" || log.action.toLowerCase().includes(filterAction.toLowerCase());

    return matchesSearch && matchesCompliance && matchesAction;
  });

  const getComplianceBadgeColor = (flag: string | null) => {
    switch (flag) {
      case "ITAR":
        return "bg-red-100 text-red-700";
      case "HIPAA":
        return "bg-green-100 text-green-700";
      case "DoD":
        return "bg-blue-100 text-blue-700";
      case "ISO-9001":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-2 text-blue-600" />
                Compliance Audit Log
              </CardTitle>
              <CardDescription>Complete audit trail with industry-specific compliance tracking</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                <Input
                  placeholder="Search users, actions, or resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={filterCompliance} onValueChange={setFilterCompliance}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Compliance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Compliance</SelectItem>
                  <SelectItem value="itar">ITAR</SelectItem>
                  <SelectItem value="hipaa">HIPAA</SelectItem>
                  <SelectItem value="dod">DoD</SelectItem>
                  <SelectItem value="iso-9001">ISO 9001</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterAction} onValueChange={setFilterAction}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="access">Document Access</SelectItem>
                  <SelectItem value="completion">SOP Completion</SelectItem>
                  <SelectItem value="generation">Contract Generation</SelectItem>
                  <SelectItem value="creation">Invoice Creation</SelectItem>
                  <SelectItem value="download">Document Download</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {filteredLogs.map((log) => (
          <Card key={log.id} className="hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <div className="flex min-w-0 items-center space-x-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="font-medium text-sm break-all">{log.user}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <span className="text-xs text-gray-500">IP: {log.ipAddress}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {log.action}
                    </Badge>
                    {log.complianceFlag && (
                      <Badge className={getComplianceBadgeColor(log.complianceFlag)}>
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        {log.complianceFlag}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-gray-500" />
                      <span className="font-medium text-sm">{log.resource}</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">{log.details}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center space-x-1">
                  <Button variant="ghost" size="sm" aria-label="View entry">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" aria-label="Download entry">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Audit Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{mockAuditLogs.length}</div>
              <p className="text-sm text-gray-600">Total Audit Events</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {mockAuditLogs.filter((log) => log.complianceFlag === "ITAR").length}
              </div>
              <p className="text-sm text-gray-600">ITAR Events</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {mockAuditLogs.filter((log) => log.complianceFlag === "HIPAA").length}
              </div>
              <p className="text-sm text-gray-600">HIPAA Events</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {mockAuditLogs.filter((log) => log.action.includes("Access")).length}
              </div>
              <p className="text-sm text-gray-600">Document Access</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComplianceAuditDemo;
