import Breadcrumb from "@/components/dynamic/Breadcrumb";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScanFace, X } from "lucide-react";

type Props = {};

function FaceidVerificationInstuctions({}: Props) {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-8 lg:gap-28 items-center py-6">
        <div className="flex items-center justify-center">
          <div className="rounded-full border-4  border-dashed border-primary w-52 h-52 md:w-72 md:h-72 flex items-center justify-center">
            <ScanFace size={110} strokeWidth={1} className="text-primary" />
          </div>
        </div>

        <div>
          <h4 className="text-lg sm:text-xl md:text-2xl font-medium text-secondary mb-4">
            Instructions to follow
          </h4>
          <ul className="list-disc ml-4 space-y-3 text-neutral-800 text-sm sm:text-base md:text-lg lg:text-xl">
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</li>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</li>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</li>
          </ul>
        </div>
      </div>

      <hr className="my-6 border-t border-neutral-200" />

      <div className="flex items-start gap-3">
        <Checkbox id="agree-face" />
        <label
          htmlFor="agree-face"
          className="text-sm sm:text-base text-neutral-800 leading-relaxed select-none"
        >
          I agree to Standard Bank using my biometric data to verify my
          identity. I have read the{" "}
          <Link
            href="#"
            className="text-primary hover:underline underline-offset-4"
          >
            Privacy Statement
          </Link>
          .
        </label>
      </div>

      <div className="flex flex-col sm:flex-row gap-5 mt-12">
        <Button variant="outline" className="md:min-w-60">
          Back
        </Button>
        <Button className="md:min-w-60">Scan my face</Button>
      </div>
    </>
  );
}

export default FaceidVerificationInstuctions;
