import { Info } from "lucide-react";
import Image from "next/image";
import icnFormFill from "@/assets/images/icons/icn_form_fill.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface DocumentsRequiredProps {
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
}

function DocumentsRequired({ onBack, onNext, onSkip }: DocumentsRequiredProps) {
  return (
    <div className="py-8 md:py-16">
      <div className="relative bg-background rounded-xl border border-neutral-200 px-4 py-6 sm:px-6 sm:py-8 md:py-16">
        <div className="max-w-[976px] mx-auto">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-2 sm:mb-3.5">
            Documents Required
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-neutral-800 mb-4 sm:mb-6 md:mb-8 leading-relaxed">
            Few documents are missing. Please upload documents to get full access
          </p>
          <div className="rounded border border-neutral-200 border-l-4 border-l-neutral-800 bg-white px-2.5 py-3 sm:py-4 mb-4 sm:mb-6 md:mb-8">
            <div className="flex items-start gap-2 sm:gap-2.5">
              <div className="flex-shrink-0 text-neutral-800">
                <Info size={20} strokeWidth={1.5} className="sm:w-6 sm:h-6" />
              </div>
              <div className="text-xs sm:text-sm text-neutral-950 font-medium">
                <p>You can continue without completing this step now.</p>
                <p className="text-neutral-900 font-normal mt-0.5">Any remaining documents can be uploaded later from your BizHub dashboard.</p>
              </div>
            </div>
          </div>
          {/* Documents list */}
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative bg-white rounded-xl border border-neutral-200 p-3 sm:p-4 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <div className="absolute w-1 h-1/2 sm:h-2/3 bg-primary left-0 top-1/2 -translate-y-1/2 rounded-r-md"></div>
                <div className="flex items-center gap-3 sm:gap-4">
                    <Image src={icnFormFill} alt="icnFormFill" width={32} height={32} className="object-contain w-6 h-6 sm:w-8 sm:h-8" />
                    <div>
                        <div className="text-sm sm:text-base text-secondary">Document {i}</div>
                        <div className="text-[10px] sm:text-xs text-primary font-medium">Awaiting completion</div>
                    </div>
                </div>

                <div className="flex-shrink-0 pl-9 sm:pl-0">
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                    upload document
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-4 sm:my-6 md:my-12 border-t border-neutral-200" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button variant="outline" className="w-full sm:w-auto sm:min-w-40 md:min-w-60" onClick={onBack}>Back</Button>
                <Link href="/dashboard">
                  <Button className="w-full sm:w-auto sm:min-w-40 md:min-w-60">Next</Button>
                </Link>
            </div>
            <Button variant="link" size="zero" className="text-sm" onClick={onSkip}>Skip for now</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentsRequired;
