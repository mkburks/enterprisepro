// Fictional sample data for the /demo workspace. No real clients or people.
export const mockClients = [
  {
    id: "aerospace-corp-001",
    name: "Aerospace Corp",
    industry: "Aerospace",
    status: "active",
    onboardingProgress: 85,
    portal: {
      brandColor: "#1e40af",
      logo: "/aerospace-logo.png",
      welcomeMessage: "Welcome to your Aerospace Corp Command Center"
    },
    assignedSOPs: [
      {
        id: "sop-001",
        title: "ITAR Compliance Documentation",
        category: "Compliance",
        status: "in-progress",
        progress: 60,
        priority: "high",
        dueDate: "2024-07-15",
        steps: [
          { id: 1, title: "Review ITAR regulations", completed: true },
          { id: 2, title: "Complete export control forms", completed: true },
          { id: 3, title: "Submit technical data sheets", completed: false },
          { id: 4, title: "Obtain legal approval", completed: false }
        ]
      },
      {
        id: "sop-002",
        title: "Quality Assurance Protocol",
        category: "Operations",
        status: "completed",
        progress: 100,
        priority: "medium",
        dueDate: "2024-07-10",
        steps: [
          { id: 1, title: "Equipment calibration", completed: true },
          { id: 2, title: "Process validation", completed: true },
          { id: 3, title: "Documentation review", completed: true }
        ]
      }
    ],
    contracts: [
      {
        id: "contract-001",
        title: "Master Service Agreement",
        status: "signed",
        signedDate: "2024-06-15",
        value: "$2.4M",
        type: "MSA"
      }
    ],
    invoices: [
      {
        id: "inv-001",
        number: "INV-2024-001",
        amount: "$75,000",
        status: "paid",
        dueDate: "2024-07-01",
        description: "Phase 1 Implementation"
      }
    ]
  },
  {
    id: "medtech-inc-002",
    name: "MedTech Inc",
    industry: "Healthcare",
    status: "active",
    onboardingProgress: 100,
    portal: {
      brandColor: "#059669",
      logo: "/medtech-logo.png",
      welcomeMessage: "Your HIPAA-Compliant Healthcare Hub"
    },
    assignedSOPs: [
      {
        id: "sop-003",
        title: "HIPAA Privacy Implementation",
        category: "Compliance",
        status: "completed",
        progress: 100,
        priority: "critical",
        dueDate: "2024-06-30",
        steps: [
          { id: 1, title: "Privacy impact assessment", completed: true },
          { id: 2, title: "Staff training completion", completed: true },
          { id: 3, title: "Security audit", completed: true },
          { id: 4, title: "Policy documentation", completed: true }
        ]
      }
    ],
    contracts: [
      {
        id: "contract-002",
        title: "Healthcare Data Processing Agreement",
        status: "signed",
        signedDate: "2024-05-20",
        value: "$1.8M",
        type: "DPA"
      }
    ],
    invoices: [
      {
        id: "inv-002",
        number: "INV-2024-002",
        amount: "$45,000",
        status: "pending",
        dueDate: "2024-07-15",
        description: "HIPAA Compliance Consulting"
      }
    ]
  }
];

export const mockAuditLogs = [
  {
    id: "audit-001",
    timestamp: "2024-07-09T14:30:00Z",
    user: "john.doe@aerocorp.example",
    action: "Document Access",
    resource: "ITAR Technical Specifications",
    details: "Accessed sensitive document via client portal",
    ipAddress: "192.168.1.100",
    complianceFlag: "ITAR"
  },
  {
    id: "audit-002",
    timestamp: "2024-07-09T13:15:00Z",
    user: "sarah.smith@medtech.example",
    action: "SOP Completion",
    resource: "HIPAA Privacy Implementation",
    details: "Completed all required steps for HIPAA SOP",
    ipAddress: "10.0.0.50",
    complianceFlag: "HIPAA"
  },
  {
    id: "audit-003",
    timestamp: "2024-07-09T12:00:00Z",
    user: "admin@enterprisepro.example",
    action: "Contract Generation",
    resource: "Master Service Agreement Template",
    details: "Generated new MSA for Aerospace Corp using AI assistance",
    ipAddress: "172.16.0.10",
    complianceFlag: null
  },
  {
    id: "audit-004",
    timestamp: "2024-07-09T10:45:00Z",
    user: "finance@enterprisepro.example",
    action: "Invoice Creation",
    resource: "INV-2024-003",
    details: "Created invoice for $125,000 - Defense contractor milestone payment",
    ipAddress: "172.16.0.15",
    complianceFlag: "DoD"
  },
  {
    id: "audit-005",
    timestamp: "2024-07-08T16:20:00Z",
    user: "jane.wilson@aerocorp.example",
    action: "Document Download",
    resource: "Quality Manual v2.3",
    details: "Downloaded updated quality manual PDF",
    ipAddress: "192.168.1.105",
    complianceFlag: "ISO-9001"
  }
];

export const mockSOPTemplates = [
  {
    id: "template-001",
    title: "ITAR Compliance Framework",
    category: "Compliance",
    industry: "Aerospace",
    steps: 8,
    estimatedTime: "2-3 weeks",
    description: "Complete ITAR compliance documentation and approval process"
  },
  {
    id: "template-002",
    title: "HIPAA Implementation Protocol",
    category: "Healthcare",
    industry: "Healthcare",
    steps: 12,
    estimatedTime: "4-6 weeks",
    description: "Full HIPAA privacy and security implementation workflow"
  },
  {
    id: "template-003",
    title: "ISO 9001 Quality Management",
    category: "Quality",
    industry: "Manufacturing",
    steps: 15,
    estimatedTime: "8-12 weeks",
    description: "Complete quality management system setup and certification"
  }
];

export const mockAutomationRules = [
  {
    id: "auto-001",
    name: "Contract Signature Workflow",
    trigger: "Contract Signed",
    actions: [
      "Send welcome email to client",
      "Create client portal access",
      "Assign onboarding SOPs",
      "Schedule kickoff meeting"
    ],
    status: "active",
    lastTriggered: "2024-07-08T14:30:00Z"
  },
  {
    id: "auto-002",
    name: "SOP Completion Follow-up",
    trigger: "SOP Marked Complete",
    actions: [
      "Send completion certificate",
      "Update client dashboard",
      "Trigger next phase SOPs",
      "Generate compliance report"
    ],
    status: "active",
    lastTriggered: "2024-07-09T13:15:00Z"
  },
  {
    id: "auto-003",
    name: "Invoice Payment Reminder",
    trigger: "Invoice 7 Days Overdue",
    actions: [
      "Send payment reminder email",
      "Update account status",
      "Notify account manager",
      "Log collection activity"
    ],
    status: "active",
    lastTriggered: "2024-07-07T09:00:00Z"
  }
];
