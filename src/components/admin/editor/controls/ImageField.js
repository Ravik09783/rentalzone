"use client";

import { useId, useRef, useState } from "react";
import { ImageIcon, Upload, X } from "lucide-react";
import { toast } from "react-toastify";
import { Button, Input } from "@/components/ui";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/cn";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";
import { imageUrlWarning } from "../utils";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

// Uploads one image to the public media bucket and returns its URL.
export async function uploadImage(file, slug) {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file (JPG, PNG, WebP, GIF or SVG).");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("That image is larger than 5 MB. Please use a smaller one.");
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
  const path = `${slug}/${Date.now()}-${safeName || "image"}`;
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: "31536000",
    contentType: file.type,
  });
  if (error) throw new Error(error.message);
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

export function ImageField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const fileInput = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [broken, setBroken] = useState(null); // URL that failed to load
  const url = f.value ?? "";

  const upload = async (file) => {
    if (!file || uploading) return;
    setUploading(true);
    const toastId = toast.loading(`Uploading ${file.name}…`);
    try {
      const publicUrl = await uploadImage(file, f.slug);
      f.update(publicUrl);
      toast.update(toastId, {
        render: "Image uploaded. Save the page to publish it.",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error) {
      toast.update(toastId, {
        render: `Upload failed: ${error.message}`,
        type: "error",
        isLoading: false,
        autoClose: 8000,
      });
    } finally {
      setUploading(false);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
    else {
      const text = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain");
      if (/^https?:\/\//i.test(text)) f.update(text.trim());
    }
  };

  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} warning={imageUrlWarning(url)} field={f}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            if (!dragOver) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          disabled={uploading}
          aria-label={url ? "Replace image: click or drop a file" : "Upload image: click or drop a file"}
          className={cn(
            "relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed bg-ink-50 text-ink-400 transition sm:w-40",
            dragOver ? "border-brand-500 bg-brand-50 text-brand-600" : "border-ink-200 hover:border-ink-300 hover:bg-ink-100",
            uploading && "cursor-progress"
          )}
        >
          {url && broken !== url ? (
            <img src={url} alt="" className="h-full w-full object-cover" onError={() => setBroken(url)} />
          ) : (
            <span className="flex flex-col items-center gap-1 px-2 text-center text-[11px] font-medium">
              <ImageIcon className="size-6" />
              {url ? "Couldn't load image" : "Drop an image or click"}
            </span>
          )}
          {uploading && (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/80 text-xs font-semibold text-ink-700">
              <span className="h-1 w-24 overflow-hidden rounded-full bg-ink-200">
                <span className="block h-full w-full animate-pulse rounded-full bg-brand-600" />
              </span>
              Uploading…
            </span>
          )}
        </button>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Input
            id={id}
            size="sm"
            type="text"
            placeholder="https://… or upload a file"
            value={url}
            spellCheck={false}
            onChange={(e) => f.update(e.target.value, { coalesce: true })}
            className="font-mono text-xs"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="xs"
              shape="rounded"
              icon={<Upload />}
              loading={uploading}
              onClick={() => fileInput.current?.click()}
            >
              {uploading ? "Uploading…" : url ? "Replace" : "Upload"}
            </Button>
            {url && (
              <Button variant="ghost" size="xs" shape="rounded" icon={<X />} onClick={() => f.update("")} className="text-red-700 hover:bg-red-50 hover:text-red-800">
                Clear
              </Button>
            )}
            <span className="self-center text-[11px] text-ink-400">JPG, PNG, WebP · up to 5 MB</span>
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="hidden"
            tabIndex={-1}
            onChange={(e) => {
              upload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
    </FieldShell>
  );
}
