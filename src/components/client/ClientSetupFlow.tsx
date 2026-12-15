import { useState } from "react";
import { useParams } from "react-router-dom";
import ClientSetupWelcome from "./ClientSetupWelcome";
import CompanyDetailsForm from "./CompanyDetailsForm";
import PortalCustomization from "./PortalCustomization";
import AgreementAcceptance from "./AgreementAcceptance";
import InitialSetup from "./InitialSetup";
import SetupCompletion from "./SetupCompletion";
import { Progress } from "@/components/ui/progress";

const STEPS = ["Welcome", "Company Details", "Portal Customization", "Agreement", "Initial Setup", "Completion"];

// Every step talks to the database through token-checked functions
// (see supabase/migrations/20261215000000_secure_client_setup.sql), so the
// client never needs to know its invitation id.
const ClientSetupFlow = () => {
  const { token } = useParams<{ token: string }>();
  const [currentStep, setCurrentStep] = useState(0);

  const progressPercentage = ((currentStep + 1) / STEPS.length) * 100;
  const handleNext = () => setCurrentStep((s) => Math.min(s + 1, STEPS.length - 1));
  const handleBack = () => setCurrentStep((s) => Math.max(s - 1, 0));

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Invalid Setup Link</h1>
          <p className="text-gray-600">Please contact your service provider for a valid setup link.</p>
        </div>
      </div>
    );
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <CompanyDetailsForm invitationToken={token} onNext={handleNext} onBack={handleBack} />;
      case 2:
        return <PortalCustomization invitationToken={token} onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <AgreementAcceptance invitationToken={token} onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <InitialSetup invitationToken={token} onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <SetupCompletion invitationToken={token} />;
      default:
        return <ClientSetupWelcome invitationToken={token} onNext={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {currentStep > 0 && (
        <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">Client Portal Setup</h2>
              <span className="text-sm text-gray-600">
                Step {currentStep + 1} of {STEPS.length}
              </span>
            </div>
            <Progress value={progressPercentage} className="w-full" />
            <div className="flex justify-between mt-2">
              {STEPS.map((title, index) => (
                <div
                  key={title}
                  className={`text-xs ${index <= currentStep ? "text-blue-600 font-medium" : "text-gray-400"}`}
                >
                  {title}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {renderCurrentStep()}
    </div>
  );
};

export default ClientSetupFlow;
