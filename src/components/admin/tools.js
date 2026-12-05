"use client";

import dynamic from "next/dynamic";
import { Spinner } from "@/components/ui";

// The billing tools build PDFs in the browser and have nothing to render on the
// server, so they load client-side only.
function Loading() {
  return (
    <div className="flex h-64 items-center justify-center text-ink-400">
      <Spinner size="lg" />
    </div>
  );
}

export const BillingTool = dynamic(() => import("./Billing"), { ssr: false, loading: Loading });
export const QuotationTool = dynamic(() => import("./Quotation"), { ssr: false, loading: Loading });
export const InvoicesTool = dynamic(() => import("./Invoices"), { ssr: false, loading: Loading });
