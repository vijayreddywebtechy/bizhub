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
    <div className="py-8 md:py-16">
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
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          <Image
            src={creditCard}
            alt="OTP Verification"
            width={108}
            height={68}
            className="object-fill rounded-lg w-20 h-auto sm:w-[108px]"
          />
          <div>
            <span className="text-sm sm:text-base md:text-lg lg:text-xl text-secondary">
              Account application
            </span>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl text-secondary font-medium mt-1">
              Account Name
            </h2>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 md:mt-11">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-2 sm:mb-3.5 leading-relaxed">
            OTP Verification
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-neutral-800 mb-4 sm:mb-6 leading-relaxed">
            Please enter the OTP sent to your registered mobile number/email to
            complete your verification
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-5 md:gap-[30px]">
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-10 sm:w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-10 sm:w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-10 sm:w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-10 sm:w-12" />
            <Input type="number" className="no-spinner text-center flex-shrink-0 w-10 sm:w-12" />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 mt-8 sm:mt-10 md:mt-12">
          <Button variant="outline" className="w-full sm:w-auto sm:min-w-60" onClick={onBack}>
            Back
          </Button>
          <Button className="w-full sm:w-auto sm:min-w-60" onClick={onNext}>Next</Button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default OtpVerification;
