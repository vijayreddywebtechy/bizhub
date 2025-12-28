import Breadcrumb from "@/components/dynamic/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import icnBranch from "@/assets/images/icons/icn_branch.png";
import { Badge } from "@/components/ui/badge";

interface EntitlementsProps {
  onBack?: () => void;
  onNext?: () => void;
}

const ROLES = [
  { id: 1, name: "Admin", desc: "Account permission" },
  { id: 2, name: "Approver", desc: "Account permission" },
  { id: 3, name: "Creator", desc: "Account permission" },
];

const Entitlements = ({ onBack, onNext }: EntitlementsProps) => {
  return (
    <div className="py-8 md:py-16">
      <div className="bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <div className="max-w-[976px] mx-auto">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-7">Entitlements</h3>

          <div className="rounded border border-neutral-200 border-l-4 border-l-neutral-800 bg-white px-2.5 py-4 mb-8">
            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 text-neutral-800">
                <Info size={24} strokeWidth={1.5} />
              </div>
              <div className="text-sm md:text-base text-neutral-950 ml-2">
                <ul className="list-disc list-inside space-y-1">
                  <li>Your role determines what actions you can perform on BizHub and connected services.</li>
                  <li>We may contact the business to verify your request</li>
                  <li>Additional KYC verification may be required before access is granted. Secure verification links will be sent if needed.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {ROLES.map((r) => (
              <div key={r.id} className="bg-white rounded-xl border border-neutral-200 p-4 flex flex-col gap-3">
                <div className="flex items-start gap-1">
                  <div className="rounded-full bg-primary/10 w-10 h-10 flex items-center justify-center text-primary font-medium">
                    <Image src={icnBranch} alt="Branch Icon" width={24} height={24} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-secondary">John Doe</div>
                    <div className="text-xs text-neutral-600">John.doe@abc-plumbing.co.za</div>
                  </div>
                </div>
                <Badge variant="outline" className="w-max font-normal bg-primary/10 border-primary/20 text-secondary rounded-full">
                  <span className="mr-1 w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
                  {r.name}
                </Badge>
                {/* <div className="inline-block bg-neutral-100 text-sm text-primary px-2 py-1 rounded">{r.name}</div> */}
                <div>
                    <div className="text-sm text-secondary font-medium mb-1">{r.desc}</div>
                    <div className="text-xs text-neutral-900">*******3988<br/>*******2389</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2">
            <div className="rounded-full text-primary">
                <Info size={18} strokeWidth={2} />
            </div>
            <div className="text-sm sm:text-base text-primary/80 leading-relaxed">Please note that the permission and roles can be reassigned later from the dashboard</div>
          </div>

          <hr className="my-6 border-t border-neutral-200" />

 
       <div className="flex items-start gap-3 mb-6">
        <Checkbox id="agree-entitle" />
        <label
          htmlFor="agree-entitle"
          className="text-sm sm:text-base text-neutral-800 leading-relaxed select-none"
        >
          I have read and understood the above and accept the terms of your {" "}
          <Link
            href="#"
            className="text-primary hover:underline underline-offset-4"
          >
            Entitlement Policy
          </Link>
          .
        </label>
      </div>

          <div className="flex flex-col sm:flex-row gap-5 mt-12">
            <Button variant="outline" className="md:min-w-60" onClick={onBack}>Back</Button>
            <Button className="md:min-w-60" onClick={onNext}>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Entitlements;