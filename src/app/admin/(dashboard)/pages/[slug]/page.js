import { notFound } from "next/navigation";
import PageEditor from "@/components/admin/PageEditor";
import { DEFAULT_CONTENT } from "@/content/defaults";
import { mergeContent } from "@/content/merge";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { getAdminSession } from "@/lib/auth";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `Edit ${PAGE_SCHEMAS[slug]?.label ?? "page"}` };
}

export default async function EditPage({ params }) {
  const { slug } = await params;
  if (!PAGE_SCHEMAS[slug]) notFound();

  const { supabase } = await getAdminSession();
  const { data, error } = await supabase
    .from("site_content")
    .select("content, updated_at")
    .eq("slug", slug)
    .maybeSingle();

  return (
    <PageEditor
      key={slug}
      slug={slug}
      initialContent={mergeContent(DEFAULT_CONTENT[slug], data?.content)}
      initialSavedAt={data?.updated_at ?? null}
      loadError={error?.message ?? null}
    />
  );
}
