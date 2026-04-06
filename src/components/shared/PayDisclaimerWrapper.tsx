import { PayDisclaimerProvider } from "./PayDisclaimerProvider";
import type { ReactNode } from "react";

// Wrapper-Island damit PayDisclaimerProvider im React-Baum des Layouts sitzt.
// Alle PayAsterisk-Buttons in anderen Islands triggern via window.dispatchEvent.
export default function PayDisclaimerWrapper({ children }: { children?: ReactNode }) {
  return (
    <PayDisclaimerProvider>
      {children ?? null}
    </PayDisclaimerProvider>
  );
}
