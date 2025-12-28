import Breadcrumb from "@/components/dynamic/Breadcrumb";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScanFace, X } from "lucide-react";
import FaceidVerificationInstuctions from "./FaceidVerificationInstuctions";
import Processing from "./Processing";

interface FaceVerifyProps {
  onBack?: () => void;
  onNext?: () => void;
  onClose?: () => void;
}

const FaceVerify = ({ onBack, onNext, onClose }: FaceVerifyProps) => {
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

      <div className="relative bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 md:right-8 md:top-8 text-neutral-500 hover:text-neutral-800 rounded-full hover:bg-neutral-200 p-1.5"
        >
          <X size={24} strokeWidth={1.5} />
        </button>
        <div className="max-w-[976px] mx-auto">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5">
            Face ID Verification
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          <FaceidVerificationInstuctions/>
          <Processing/>
          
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
};

export default FaceVerify;
