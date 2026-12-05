import Link from "next/link";

export const isExternal = (href) => /^https?:\/\//i.test(href ?? "");

// Admin pages are a separate app shell: a full page load keeps the public
// site's client state (quote list, menus) out of it.
export const isAdminPath = (href) => href === "/admin" || href?.startsWith("/admin/");

export const toTel = (number) => `tel:${String(number ?? "").replace(/[^\d+]/g, "")}`;

export const toWhatsApp = (number, text) => {
  const digits = String(number ?? "").replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};

// A link whose target comes from content. Internal pages use next/link, web
// addresses open in a new tab, anything else (tel:, mailto:, #section) is a
// plain <a>. With no href it renders a <span> so layouts don't break.
export default function SmartLink({ href, children, ...props }) {
  if (!href) return <span {...props}>{children}</span>;
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/") && !href.startsWith("//") && !isAdminPath(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
