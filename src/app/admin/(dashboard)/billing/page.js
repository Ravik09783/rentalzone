import { Suspense } from "react";
import { BillingTool } from "@/components/admin/tools";

export const metadata = { title: "New invoice" };

// Query string: ?invoice=<id> edits that invoice, ?enquiry=<id> prefills from
// an enquiry. The tool reads them with useSearchParams, hence the boundary.
export default function BillingPage() {
  return (
    <Suspense fallback={null}>
      <BillingTool />
    </Suspense>
  );
}
