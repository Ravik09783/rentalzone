import InvoicesPage from "@/components/admin/invoices/InvoicesPage";

export const metadata = { title: "Invoices" };

// The admin layout supplies the shell and <main>; this page only adds its gutter.
export default function AdminInvoicesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <InvoicesPage />
    </div>
  );
}
