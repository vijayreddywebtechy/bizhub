import { Info } from "lucide-react";
import Image from "next/image";
import icnFormFill from "@/assets/images/icons/icn_form_fill.png";
import { Button } from "@/components/ui/button";

interface DocumentsRequiredProps {
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
}

function DocumentsRequired({ onBack, onNext, onSkip }: DocumentsRequiredProps) {
  return (
    <div className="py-20">
      <div className="relative bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <div className="max-w-[976px] mx-auto">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5">
            Documents Required
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-8 leading-relaxed">
            Few documents are missing. Please upload documents to get full access
          </p>
          <div className="rounded border border-neutral-200 border-l-4 border-l-neutral-800 bg-white px-2.5 py-4 mb-8">
            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 text-neutral-800">
                <Info size={24} strokeWidth={1.5} />
              </div>
              <div className="text-sm text-neutral-950 font-medium">
                <p>You can continue without completing this step now.</p>
                <p className="text-neutral-900 font-normal mt-0.5">Any remaining documents can be uploaded later from your BizHub dashboard.</p>
              </div>
            </div>
          </div>
          {/* Documents list */}
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative bg-white rounded-xl border border-neutral-200 p-4 md:p-6 flex items-center justify-between gap-4">
                <div className="absolute w-1 h-2/3 bg-primary left-0 rounded-r-md"></div>
                <div className="flex items-center gap-4">
                    <Image src={icnFormFill} alt="icnFormFill" width={32} height={32} className="object-contain" />
                    <div>
                        <div className="text-sm sm:text-base text-secondary">Document {i}</div>
                        <div className="text-xs text-primary font-medium">Awaiting completion</div>
                    </div>
                </div>

                <div className="flex-shrink-0">
                  <Button variant="outline" size="md">
                    upload document
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-6 md:my-12 border-t border-neutral-200" />

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <Button variant="outline" className="md:min-w-60" onClick={onBack}>Back</Button>
                <Button className="md:min-w-60" onClick={onNext}>Next</Button>
            </div>
            <Button variant="link" size="zero" onClick={onSkip}>Skip for now</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentsRequired;
