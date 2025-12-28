import Link from "next/link";
import { Button } from "@/components/ui/button";

interface SelectSuitProps {
  onRegister?: () => void;
  onSignIn?: () => void;
}

function SelectSuit({ onRegister, onSignIn }: SelectSuitProps) {
  return (
    <div className="text-center py-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-secondary mb-4 leading-tight">
        Bizhub
      </h2>
      <p className="text-base sm:text-lg md:text-xl mb-8">
        Select the option that best suits your business{" "}
      </p>
      <div className="bg-background rounded-xl border border-neutral-200 px-6 py-8 md:p-9">
        <div>
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5 leading-relaxed">
            EXISTING BIZHUB CUSTOMER
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-4 leading-relaxed max-w-3xl mx-auto">
            Sign in using your Standard Bank user name and password
          </p>
          <Button className="mb-3.5 min-w-[200px]" onClick={onSignIn}>sign in</Button>
          <p className="text-sm text-neutral-800 leading-relaxed">
            By signing in, I agree to the{" "}
            <Link href="#" className="text-primary hover:underline">
              T&Cs
            </Link>
          </p>
        </div>
        <div className="border-t border-neutral-200 my-12"></div>
        <div>
          <h3 className="text-xl md:text-2xl lg:text-3xl text-secondary font-medium mb-3.5 leading-relaxed">
            NEW BIZHUB CUSTOMER
          </h3>
          <p className="text-sm sm:text-base md:text-xl text-neutral-800 mb-4 leading-relaxed max-w-3xl mx-auto">
            Register your Standard Bank online profile by providing a few
            details and and creating username and password
          </p>
          <Button className="mb-3.5 min-w-[200px]" onClick={onRegister}>Register</Button>
        </div>
      </div>
    </div>
  );
}

export default SelectSuit;
