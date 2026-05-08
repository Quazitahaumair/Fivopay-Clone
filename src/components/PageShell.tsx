import { ReactNode } from "react";
import { CleoNav } from "./CleoNav";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <CleoNav variant="light" />
      <main className="bg-soft-gradient pt-28">{children}</main>
      <SiteFooter />
    </>
  );
}
