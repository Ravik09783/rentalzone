import { Suspense } from "react";
import { QuotationTool } from "@/components/admin/tools";

export const metadata = { title: "Quotation" };

// Query string: ?quotation=<id> edits that quotation. The tool reads it with
// useSearchParams, hence the boundary.
export default function QuotationPage() {
  return (
    <Suspense fallback={null}>
      <QuotationTool />
    </Suspense>
  );
}
