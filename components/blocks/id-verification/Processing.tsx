import Image from "next/image";
import processingLoader from "@/assets/images/loaders/loader.png";
import iconAlertPositive from "@/assets/images/icons/icn_avatar_alert_positive.png";
import { Button } from "@/components/ui/button";

type Props = {};

function Processing({}: Props) {
  return (
    <>
      <div className="flex flex-col items-center text-center mt-10">
        <Image
          src={processingLoader}
          alt="Processing"
          width={145}
          height={145}
          className="mx-auto"
        />
        <p className="text-lg md:text-xl text-secondary font-medium mt-2">
          Processing...
        </p>
        <span className="text-sm md:text-base text-neutral-800 mt-2">
          give us a moment
        </span>
      </div>

      {/* Verified Status */}
      <div className="flex flex-col items-center text-center mt-10">
        <Image
          src={iconAlertPositive}
          alt="iconAlertPositive"
          width={126}
          height={126}
          className="mx-auto"
        />
        <p className="text-lg md:text-xl text-secondary font-medium mt-6">
          Account Verified
        </p>
        <span className="text-sm md:text-base text-neutral-800 mt-2">
          Your account has been verified successfully. Proceed with the application
        </span>
        <Button className="mt-6 md:min-w-60">get started</Button>
      </div>
    </>
  );
}

export default Processing;
