import Image from "next/image";
import Breadcrumb from "@/components/dynamic/Breadcrumb";
import creditCard from "@/assets/images/cards/credit_card.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface OtpVerificationProps {
  onBack?: () => void;
  onNext?: () => void;
}

function OtpVerification({ onBack, onNext }: OtpVerificationProps) {
  return (
    <div className="py-20">
      <Breadcrumb
        className="sm:justify-center md:mb-10"
        items={[
          { label: "Breadcrumb", href: "/" },
          { label: "Breadcrumb", href: "/" },
          { label: "Breadcrumb", href: "/" },
          { label: "Breadcrumb" },
        ]}
      />
      <div className="bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <div className="max-w-[976px] mx-auto">
        <div className="flex gap-8">
          <Image
            src={creditCard}
            alt="OTP Verification"
            width={108}
            height={68}
            className="object-fill rounded-lg"
          />
          <div>
            <span className="text-base sm:text-lg md:text-xl text-secondary">
              Account application
            </span>
            <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-secondary font-medium mt-1">
              Account Name
            </h2>
          </div>
        </div>
        <div className="mt-11">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5 leading-relaxed">
            OTP Verification
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-6 leading-relaxed">
            Please enter the OTP sent to your registered mobile number/email to
            complete your verification
          </p>
          <div className="flex gap-[30px]">
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-12" />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-5 mt-12">
          <Button variant="outline" className="md:min-w-60" onClick={onBack}>
            Back
          </Button>
          <Button className="md:min-w-60" onClick={onNext}>Next</Button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default OtpVerification;
