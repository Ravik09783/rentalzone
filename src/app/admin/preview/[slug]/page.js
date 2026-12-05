import { notFound, redirect } from "next/navigation";
import { PAGE_SLUGS } from "@/content/defaults";
import { getAdminSession } from "@/lib/auth";
import { getPageContent } from "@/lib/content";
import PreviewFrame from "./PreviewFrame";

// Live preview used by the page editor (in an iframe). It starts from the
// saved content and then shows whatever the editor posts to it; see
// src/components/admin/editor/previewProtocol.js. The site settings page
// previews the home page with the edited settings.

export const metadata = {
  title: "Preview",
  robots: { index: false, follow: false, nocache: true },
};

export default async function PreviewPage({ params }) {
  const { slug } = await params;
  if (!PAGE_SLUGS.includes(slug)) notFound();

  // Reading the session also makes this route render per request.
  const { user, isAdmin } = await getAdminSession();
  if (!user) redirect("/admin/login");
  if (!isAdmin) redirect("/admin");

  const viewSlug = slug === "site" ? "home" : slug;
  const [site, content] = await Promise.all([getPageContent("site"), getPageContent(viewSlug)]);

  return <PreviewFrame slug={slug} initialSite={site} initialContent={content} />;
}
