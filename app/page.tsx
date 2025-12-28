"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import SelectSuit from "@/components/blocks/SelectSuit";
import IdentityVerification from "@/components/blocks/id-verification/IdentityVerification";
import OtpVerification from "@/components/blocks/id-verification/OtpVerification";
import FaceVerify from "@/components/blocks/id-verification/FaceVerify";
import AccountApplication from "@/components/blocks/id-verification/AccountApplication";
import Entitlements from "@/components/blocks/id-verification/Entitlements";
import DocumentsRequired from "@/components/blocks/id-verification/DocumentsRequired";

type Step = 
  | "select-suit"
  | "identity-verification"
  | "otp-verification"
  | "face-verify"
  | "account-application"
  | "entitlements"
  | "documents-required";

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>("select-suit");

  const goToStep = (step: Step) => setCurrentStep(step);

  const renderStep = () => {
    switch (currentStep) {
      case "select-suit":
        return (
          <SelectSuit
            onRegister={() => goToStep("identity-verification")}
          />
        );
      case "identity-verification":
        return (
          <IdentityVerification
            onBack={() => goToStep("select-suit")}
            onNext={() => goToStep("otp-verification")}
          />
        );
      case "otp-verification":
        return (
          <OtpVerification
            onBack={() => goToStep("identity-verification")}
            onNext={() => goToStep("face-verify")}
          />
        );
      case "face-verify":
        return (
          <FaceVerify
            onBack={() => goToStep("otp-verification")}
            onNext={() => goToStep("account-application")}
            onClose={() => goToStep("select-suit")}
          />
        );
      case "account-application":
        return (
          <AccountApplication
            onBack={() => goToStep("face-verify")}
            onNext={() => goToStep("entitlements")}
          />
        );
      case "entitlements":
        return (
          <Entitlements
            onBack={() => goToStep("account-application")}
            onNext={() => goToStep("documents-required")}
          />
        );
      case "documents-required":
        return (
          <DocumentsRequired
            onBack={() => goToStep("entitlements")}
            onNext={() => {
              // Final step - could redirect to dashboard or show success
              console.log("Registration complete!");
            }}
            onSkip={() => {
              console.log("Skipped documents");
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className="bg-neutral-100">
        <div className="page-container">
          {renderStep()}
        </div>
      </div>
    </MainLayout>
  );
}
