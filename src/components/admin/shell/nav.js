import { LayoutDashboard, FileText, Inbox, FilePlus2, FileSignature, ReceiptText } from "lucide-react";

// The sidebar. `badge` names a key in the counts object the layout passes in.
export const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/pages", label: "Pages", icon: FileText },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, badge: "newEnquiries" },
  { href: "/admin/billing", label: "New invoice", icon: FilePlus2 },
  { href: "/admin/quotation", label: "Quotation", icon: FileSignature },
  { href: "/admin/invoices", label: "Invoices", icon: ReceiptText },
];

export const isActivePath = (pathname, item) =>
  item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
