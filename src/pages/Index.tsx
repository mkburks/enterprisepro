import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Users,
  FileEdit,
  FileText,
  Zap,
  Shield,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Play,
  Plane,
  HeartPulse,
  Factory,
  Briefcase,
  LayoutDashboard,
  MonitorSmartphone
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: FileEdit,
      title: "SOP Builder",
      description: "Create modular Standard Operating Procedures with drag-and-drop interface",
      bgClass: "bg-primary"
    },
    {
      icon: FileText,
      title: "Smart Contracts",
      description: "AI-powered contract generation with e-signature integration",
      bgClass: "bg-orange"
    },
    {
      icon: Users,
      title: "Client Management",
      description: "Auto-generated client portals with progress tracking",
      bgClass: "bg-secondary"
    },
    {
      icon: Zap,
      title: "Automation Engine",
      description: "Visual workflow builder with intelligent automation rules",
      bgClass: "bg-accent"
    }
  ];

  const industries = [
    {
      icon: Plane,
      title: "Aerospace & Defense",
      compliance: "ITAR",
      outcome: "Export-controlled documentation with full audit trails",
      bgClass: "bg-primary"
    },
    {
      icon: HeartPulse,
      title: "Healthcare",
      compliance: "HIPAA",
      outcome: "Privacy-compliant onboarding and document handling",
      bgClass: "bg-secondary"
    },
    {
      icon: Factory,
      title: "Manufacturing",
      compliance: "ISO 9001",
      outcome: "Quality management SOPs with version control",
      bgClass: "bg-accent"
    },
    {
      icon: Briefcase,
      title: "Business Services",
      compliance: "SOC 2",
      outcome: "Standardized delivery across every client engagement",
      bgClass: "bg-orange"
    }
  ];

  const providerFeatures = [
    "Drag-and-drop SOP builder with templates",
    "AI contract & agreement generator with e-sign",
    "Invoice builder with payment integrations",
    "Visual automation engine (if X, then Y)",
    "AI provider assistant for drafts & alerts",
    "Compliance & audit logs (HIPAA, ITAR, ISO)",
    "Document intelligence & auto-tagging",
    "Internal messaging with clients"
  ];

  const clientFeatures = [
    "Branded portal with secure login",
    "Auto-generated client snapshot",
    "Assigned SOPs & task tracking",
    "Contracts & document library",
    "Project timeline & milestones",
    "Video training hub",
    "AI assistant for 'What's next?'",
    "Messaging, invoices & payments"
  ];

  const benefits = [
    "Pass audits with complete, exportable activity logs",
    "Reduce manual onboarding work by 80%",
    "Standardize delivery across every client",
    "Give clients a branded, professional experience"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              EnterprisePro
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/demo" className="hidden sm:block">
              <Button variant="outline" size="sm">
                <Play className="h-4 w-4 mr-2" />
                Live Demo
              </Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                Access Now
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-6 bg-blue-100 text-blue-700 border-blue-200">
          Built for Regulated Industries
        </Badge>

        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Compliance-Heavy Client Work, Without the Chaos
        </h1>

        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          The all-in-one platform for service providers in aerospace, defense, healthcare, and manufacturing. Onboard clients, deliver SOPs, and stay audit-ready for ITAR, HIPAA, and ISO 9001 — from one command center.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/auth">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
              Access Now
              <ArrowRight className="ml-2 h-4 w-4 text-white" />
            </Button>
          </Link>
          <Link to="/demo">
            <Button size="lg" variant="outline">
              <Play className="mr-2 h-4 w-4" />
              Live Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Who It's For */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Purpose-Built for Your Industry</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Whether you answer to ITAR, HIPAA, or ISO auditors, EnterprisePro keeps every step documented and every client on track.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-md">
              <CardHeader className="text-center">
                <div className={`h-16 w-16 ${industry.bgClass} rounded-xl flex items-center justify-center mx-auto mb-4 vibrant-card icon-pop`}>
                  <industry.icon className="h-8 w-8 text-white drop-shadow-sm" />
                </div>
                <CardTitle className="text-lg">{industry.title}</CardTitle>
                <Badge variant="secondary" className="mx-auto mt-2">{industry.compliance}</Badge>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  {industry.outcome}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Two Sides of the Platform */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Two Portals, One Platform</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your team gets a command center. Your clients get a branded portal. Everything syncs in real time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="bg-primary p-6">
              <div className="flex items-center space-x-3">
                <LayoutDashboard className="h-8 w-8 text-white" />
                <div>
                  <h3 className="text-xl font-bold text-white">Service Provider Command Center</h3>
                  <p className="text-blue-100 text-sm">Run your entire operation</p>
                </div>
              </div>
            </div>
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {providerFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="bg-secondary p-6">
              <div className="flex items-center space-x-3">
                <MonitorSmartphone className="h-8 w-8 text-white" />
                <div>
                  <h3 className="text-xl font-bold text-white">Client Portal</h3>
                  <p className="text-green-100 text-sm">Auto-generated for every client</p>
                </div>
              </div>
            </div>
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {clientFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools to manage your service operations from client onboarding to project completion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-md">
              <CardHeader className="text-center">
                <div className={`h-16 w-16 ${feature.bgClass} rounded-xl flex items-center justify-center mx-auto mb-4 vibrant-card icon-pop`}>
                  <feature.icon className="h-8 w-8 text-white drop-shadow-sm" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Why Choose EnterprisePro?</h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/auth">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                  Access Now
                  <ArrowRight className="ml-2 h-4 w-4 text-white" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-xl shadow-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Performance Metrics</h3>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Automation Rate</span>
                  <span className="font-semibold">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Client Satisfaction</span>
                  <span className="font-semibold">4.8/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Time Saved</span>
                  <span className="font-semibold">12+ hrs/week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Audit Readiness</span>
                  <span className="font-semibold">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0 text-white">
          <CardContent className="text-center py-16">
            <h2 className="text-3xl font-bold mb-4">Ready to Run Audit-Ready Operations?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join service providers in regulated industries who trust EnterprisePro to deliver compliant, consistent client work.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/auth">
                <Button size="lg" variant="secondary">
                  Access Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <Play className="mr-2 h-4 w-4" />
                  Live Demo
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t">
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-gray-700">EnterprisePro</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
            <span className="flex items-center gap-1"><Shield className="h-4 w-4" /> Enterprise Security</span>
            <span>🛡️ GDPR Compliant</span>
            <span>✅ 99.9% Uptime</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
