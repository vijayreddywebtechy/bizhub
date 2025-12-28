import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "../../ui/checkbox";

interface IdentityVerificationProps {
  onBack?: () => void;
  onNext?: () => void;
}

const IdentityVerification = ({
  onBack,
  onNext,
}: IdentityVerificationProps) => {
  return (
    <div className="py-8 md:py-16">
      <div className="bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <div className="max-w-[976px] mx-auto">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5 leading-relaxed">
            Identify yourself to continue registering
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-4 leading-relaxed">
            we use this info to retrieve businesses you’re authorised to act
            for.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-9 md:gap-10 my-8">
            <div>
              <Input placeholder="Business director’s ID number*" />
            </div>
            <div>
              <Input placeholder="Cellphone number*" />
            </div>
            <div>
              <Input placeholder="Email address*" />
            </div>
          </div>
          <h4 className="text-xl md:text-2xl text-neutral-500 font-medium mb-3.5 leading-relaxed">
            Data Privacy
          </h4>
          <div className="pb-9 mb-6 border-b border-neutral-200">
            <p className="text-base text-secondary max-w-3xl line-clamp-1">
              Please be advised that{" "}
              <Link
                href="#"
                className="text-primary underline underline-offset-4"
              >
                Standard Bank
              </Link>{" "}
              use your information to verify your identity and retrieve your
              business records
            </p>
            <Button
              size="zero"
              variant="link"
              className="hover:underline capitalize h-auto"
            >
              Learn More
            </Button>
          </div>
          <div className="flex items-start gap-3">
            <Checkbox id="privacystat" className="flex-shrink-0" />

            <label
              htmlFor="privacystat"
              className="text-sm sm:text-base text-neutral-800 leading-relaxed select-none"
            >
              I have read and understood the above and accept the terms of your
              <Link
                href="#"
                className="text-primary hover:underline underline-offset-4 ml-1"
              >
                Privacy Statement
              </Link>
              .
            </label>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 mt-12">
            <Button variant="outline" className="sm:min-w-60" onClick={onBack}>
              Back
            </Button>
            <Button className="sm:min-w-60" onClick={onNext}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityVerification;
