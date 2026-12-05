"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Monitor, RefreshCw, Smartphone, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { PREVIEW_MESSAGE, PREVIEW_READY_MESSAGE } from "./previewProtocol";

// Live preview: an iframe of /admin/preview/<slug> that receives the content
// being edited through postMessage (see src/app/admin/preview/[slug]).
//
// Message from editor → frame: { type: "rz-preview", slug, content, site }
//   content = the page content being edited; site = the edited site settings
//   when slug is "site" (the frame then shows the home page with them).
// Message from frame → editor: { type: "rz-preview-ready", slug } on mount.

const DEBOUNCE_MS = 300;
const FRAME_WIDTH = { desktop: 1280, mobile: 390 };

function sendPreview(frame, slug, content) {
  frame?.contentWindow?.postMessage(
    { type: PREVIEW_MESSAGE, slug, content, site: slug === "site" ? content : undefined },
    window.location.origin
  );
}

export default function PreviewPane({ slug, content, device, onDeviceChange, mode = "column", onClose, className }) {
  const frameRef = useRef(null);
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [reloads, setReloads] = useState(0);

  const post = () => sendPreview(frameRef.current, slug, content);

  // Debounced updates while typing; an immediate one when the frame says it is ready.
  useEffect(() => {
    const timer = setTimeout(() => sendPreview(frameRef.current, slug, content), DEBOUNCE_MS);
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.data?.type !== PREVIEW_READY_MESSAGE) return;
      sendPreview(frameRef.current, slug, content);
    };
    window.addEventListener("message", onMessage);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
    };
  }, [content, slug]);

  // Fit the frame to the pane.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Escape closes the slide-over (unless a popover is open and takes it).
  useEffect(() => {
    if (mode !== "overlay") return undefined;
    const onKey = (e) => {
      if (e.key === "Escape" && !document.querySelector("[data-popover-open]")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, onClose]);

  const frameWidth = FRAME_WIDTH[device] ?? FRAME_WIDTH.desktop;
  const scale = size.width ? Math.min(1, size.width / frameWidth) : 1;
  const frameHeight = size.height ? size.height / scale : 800;
  const src = `/admin/preview/${slug}`;

  const panel = (
    <div className={cn("flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-ink-100 shadow-card", className)}>
      <div className="flex items-center gap-2 border-b border-ink-200 bg-white px-3 py-2">
        <div role="group" aria-label="Preview size" className="flex rounded-lg bg-ink-100 p-0.5">
          <DeviceButton active={device === "desktop"} onClick={() => onDeviceChange("desktop")} label="Desktop">
            <Monitor />
          </DeviceButton>
          <DeviceButton active={device === "mobile"} onClick={() => onDeviceChange("mobile")} label="Mobile">
            <Smartphone />
          </DeviceButton>
        </div>
        <span className="text-xs text-ink-500">
          {frameWidth}px{scale < 1 && ` · ${Math.round(scale * 100)}%`}
        </span>
        <span className="flex-1" />
        <ToolButton label="Reload preview" onClick={() => setReloads((n) => n + 1)}>
          <RefreshCw />
        </ToolButton>
        <a
          href={src}
          target="_blank"
          rel="noopener"
          title="Open the saved version in a new tab"
          aria-label="Open the saved version in a new tab"
          className="inline-flex size-8 items-center justify-center rounded-lg text-ink-500 transition hover:bg-ink-100 hover:text-ink-900 [&_svg]:size-4"
        >
          <ExternalLink />
        </a>
        {mode === "overlay" && (
          <ToolButton label="Close preview" onClick={onClose}>
            <X />
          </ToolButton>
        )}
      </div>
      <div ref={containerRef} className="relative flex-1 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 bg-white shadow-card"
          style={{ width: frameWidth * scale, height: size.height || "100%" }}
        >
          <iframe
            key={`${slug}-${reloads}`}
            ref={frameRef}
            src={src}
            title={`Preview of the ${slug} page`}
            onLoad={post}
            className="origin-top-left border-0 bg-white"
            style={{ width: frameWidth, height: frameHeight, transform: `scale(${scale})` }}
          />
        </div>
      </div>
      <p className="border-t border-ink-200 bg-white px-3 py-1.5 text-[11px] text-ink-500">
        Shows your unsaved changes. Links are disabled in the preview.
      </p>
    </div>
  );

  if (mode === "overlay") {
    return (
      <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true" aria-label="Live preview">
        <button type="button" aria-label="Close preview" onClick={onClose} className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]" />
        <div className="relative h-full w-full max-w-[600px] p-2 sm:p-3">{panel}</div>
      </div>
    );
  }
  return panel;
}

function DeviceButton({ active, onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-7 w-8 items-center justify-center rounded-md transition [&_svg]:size-4",
        active ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-900"
      )}
    >
      {children}
    </button>
  );
}

function ToolButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex size-8 items-center justify-center rounded-lg text-ink-500 transition hover:bg-ink-100 hover:text-ink-900 [&_svg]:size-4"
    >
      {children}
    </button>
  );
}
