"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "react-toastify";
import { DEFAULT_CONTENT } from "@/content/defaults";
import { PAGE_SCHEMAS } from "@/content/schemas";
import { resetPageContent, savePageContent } from "@/app/admin/actions";
import { cn } from "@/lib/cn";
import { Fields } from "./fields";
import ConfirmDialog from "./editor/ConfirmDialog";
import DraftBanner from "./editor/DraftBanner";
import { EditorProvider } from "./editor/EditorContext";
import PreviewPane from "./editor/PreviewPane";
import SaveBar from "./editor/SaveBar";
import SectionNav from "./editor/SectionNav";
import { clearDraft, forgetInitialDraft, getInitialDraft, noDraft, subscribeToNothing, writeDraft } from "./editor/drafts";
import { editorReducer, initialEditorState } from "./editor/history";
import { deepEqual, getAt, slugify } from "./editor/utils";

// Pages the link picker offers (the site settings share "/" with the home page).
const LINK_OPTIONS = Object.entries(PAGE_SCHEMAS)
  .filter(([slug]) => slug !== "site")
  .map(([, schema]) => ({ value: schema.path, label: schema.label }));

const WIDE_QUERY = "(min-width: 1280px)";
const subscribeWide = (callback) => {
  const mq = window.matchMedia(WIDE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};
const isWideNow = () => window.matchMedia(WIDE_QUERY).matches;
const wideOnServer = () => true;

const DRAFT_AUTOSAVE_MS = 800;
const SCROLL_SPY_OFFSET = 120;

const friendlyError = (message) =>
  /row-level security|permission denied|not authorized|JWT/i.test(message ?? "")
    ? `${message}. You need to be signed in as an admin to save.`
    : message;

const sectionId = (section, index) => `section-${index}-${slugify(section.key ?? section.title)}`;
const sectionPaths = (section) => (section.key ? [[section.key]] : section.fields.map((f) => [f.key]));

export default function PageEditor({ slug, initialContent, initialSavedAt, loadError }) {
  const schema = PAGE_SCHEMAS[slug];
  const defaults = DEFAULT_CONTENT[slug];
  const rootRef = useRef(null);

  const [state, dispatch] = useReducer(editorReducer, { content: initialContent, savedAt: initialSavedAt }, initialEditorState);
  const { content, saved, savedAt, past, future } = state;
  const dirty = !deepEqual(content, saved);
  const [isPending, startTransition] = useTransition();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [device, setDevice] = useState("desktop");
  const [confirmReset, setConfirmReset] = useState(false);
  const [collapsed, setCollapsed] = useState(() => new Set(schema.sections.filter((s) => s.collapsed).map((s) => s.title)));
  const [activeId, setActiveId] = useState(() => (schema.sections[0] ? sectionId(schema.sections[0], 0) : null));
  const isWide = useSyncExternalStore(subscribeWide, isWideNow, wideOnServer);

  /* ───────── drafts ───────── */

  const initialDraft = useSyncExternalStore(subscribeToNothing, () => getInitialDraft(slug), noDraft);
  const [draftDecided, setDraftDecided] = useState(false);
  const draftOffer =
    !draftDecided &&
    initialDraft &&
    !deepEqual(initialDraft.content, saved) &&
    (!initialSavedAt || Date.parse(initialDraft.at) > Date.parse(initialSavedAt))
      ? initialDraft
      : null;

  // A draft that is stale (older than the saved copy, or identical) is dropped quietly.
  useEffect(() => {
    if (initialDraft && !draftOffer && !draftDecided) clearDraft(slug);
  }, [slug, initialDraft, draftOffer, draftDecided]);

  // Keep the unsaved content on this device until it is saved.
  useEffect(() => {
    if (draftOffer) return undefined;
    if (!dirty) {
      clearDraft(slug);
      return undefined;
    }
    const timer = setTimeout(() => writeDraft(slug, content, savedAt), DRAFT_AUTOSAVE_MS);
    return () => clearTimeout(timer);
  }, [slug, content, dirty, savedAt, draftOffer]);

  useEffect(() => () => forgetInitialDraft(slug), [slug]);

  /* ───────── editing ───────── */

  const update = useCallback((path, value, options) => {
    dispatch({ type: "set", path, value, at: Date.now(), coalesce: Boolean(options?.coalesce) });
  }, []);

  const editor = useMemo(
    () => ({ slug, content, saved, defaults, update, linkOptions: LINK_OPTIONS }),
    [slug, content, saved, defaults, update]
  );

  const save = useCallback(() => {
    if (!dirty || isPending) return;
    startTransition(async () => {
      const result = await savePageContent(slug, content);
      if (result.ok) {
        dispatch({ type: "saved", savedAt: result.updatedAt });
        clearDraft(slug);
        toast.success("Saved. The live site is updated.");
      } else {
        toast.error(`Not saved: ${friendlyError(result.error)}`, { autoClose: 10000 });
      }
    });
  }, [slug, content, dirty, isPending]);

  const reset = () => {
    startTransition(async () => {
      const result = await resetPageContent(slug);
      setConfirmReset(false);
      if (result.ok) {
        dispatch({ type: "reset", content: defaults });
        clearDraft(slug);
        toast.success("Page reset to its original content.");
      } else {
        toast.error(`Not reset: ${friendlyError(result.error)}`, { autoClose: 10000 });
      }
    });
  };

  const undo = () => dispatch({ type: "undo" });
  const redo = () => dispatch({ type: "redo" });

  // Ctrl/Cmd+S saves, Ctrl+Z / Ctrl+Shift+Z (or Ctrl+Y) undo and redo; leaving
  // with unsaved changes asks first.
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === "s") {
        e.preventDefault();
        save();
      } else if (key === "z") {
        e.preventDefault();
        dispatch({ type: e.shiftKey ? "redo" : "undo" });
      } else if (key === "y") {
        e.preventDefault();
        dispatch({ type: "redo" });
      }
    };
    const onBeforeUnload = (e) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [dirty, save]);

  /* ───────── sections ───────── */

  const sections = schema.sections.map((section, index) => {
    const id = sectionId(section, index);
    const paths = sectionPaths(section);
    return {
      id,
      section,
      title: section.title,
      unsaved: paths.some((p) => !deepEqual(getAt(content, p), getAt(saved, p))),
      custom: paths.some((p) => !deepEqual(getAt(content, p), getAt(defaults, p))),
    };
  });

  // Scroll-spy: the section whose top is closest above the save bar is active.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const nodes = rootRef.current?.querySelectorAll("[data-editor-section]") ?? [];
      let current = null;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= SCROLL_SPY_OFFSET) current = node.id;
        else break;
      }
      if (current) setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const jumpTo = (id) => {
    const entry = sections.find((s) => s.id === id);
    if (!entry) return;
    setCollapsed((prev) => {
      if (!prev.has(entry.title)) return prev;
      const next = new Set(prev);
      next.delete(entry.title);
      return next;
    });
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleSection = (title) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  const showColumnPreview = previewOpen && isWide;

  return (
    <EditorProvider value={editor}>
      <div ref={rootRef} className="px-4 pb-24 sm:px-6 lg:px-8">
        <SaveBar
          schema={schema}
          dirty={dirty}
          pending={isPending}
          savedAt={savedAt}
          canUndo={past.length > 0}
          canRedo={future.length > 0}
          onUndo={undo}
          onRedo={redo}
          previewOpen={previewOpen}
          onTogglePreview={() => setPreviewOpen((v) => !v)}
          onReset={() => setConfirmReset(true)}
          onSave={save}
        />

        <div className="mt-5 space-y-4">
          {schema.description && <p className="text-sm text-ink-500">{schema.description}</p>}

          {loadError && (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Saved content couldn&apos;t be loaded ({loadError}), so the original content is shown. Saving will fail until
              the database migration has been run.
            </p>
          )}

          {draftOffer && (
            <DraftBanner
              draft={draftOffer}
              onRestore={() => {
                dispatch({ type: "replace", content: draftOffer.content });
                setDraftDecided(true);
                forgetInitialDraft(slug);
              }}
              onDiscard={() => {
                clearDraft(slug);
                setDraftDecided(true);
                forgetInitialDraft(slug);
              }}
            />
          )}

          {!isWide && <SectionNav variant="chips" sections={sections} activeId={activeId} onJump={jumpTo} />}

          <div
            className={cn(
              "xl:grid xl:items-start xl:gap-6",
              showColumnPreview ? "xl:grid-cols-[11rem_minmax(0,1fr)_minmax(26rem,42%)]" : "xl:grid-cols-[11rem_minmax(0,1fr)]"
            )}
          >
            <aside className="hidden xl:sticky xl:top-[4.5rem] xl:block">
              <SectionNav sections={sections} activeId={activeId} onJump={jumpTo} />
            </aside>

            <div className="min-w-0 space-y-4">
              {sections.map(({ id, section, unsaved, custom }) => {
                const isCollapsed = collapsed.has(section.title);
                return (
                  <section
                    key={id}
                    id={id}
                    data-editor-section
                    aria-labelledby={`${id}-title`}
                    className="scroll-mt-20 rounded-2xl border border-ink-100 bg-white shadow-card"
                  >
                    <div className="flex items-start gap-3 px-5 py-4">
                      <button
                        type="button"
                        onClick={() => toggleSection(section.title)}
                        aria-expanded={!isCollapsed}
                        aria-controls={`${id}-body`}
                        className="flex min-w-0 flex-1 items-start gap-3 text-left"
                      >
                        <ChevronDown
                          className={cn("mt-1 size-4 shrink-0 text-ink-400 transition-transform", isCollapsed && "-rotate-90")}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <h2 id={`${id}-title`} className="font-display text-base font-semibold text-ink-950">
                              {section.title}
                            </h2>
                            {unsaved ? (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                                Unsaved
                              </span>
                            ) : (
                              custom && (
                                <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-600">
                                  Customised
                                </span>
                              )
                            )}
                          </span>
                          {section.description && <span className="mt-0.5 block text-sm text-ink-500">{section.description}</span>}
                        </span>
                      </button>
                    </div>
                    {!isCollapsed && (
                      <div id={`${id}-body`} className="space-y-5 border-t border-ink-100 px-5 py-5">
                        <Fields fields={section.fields} path={section.key ? [section.key] : []} />
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {showColumnPreview && (
              <div className="hidden xl:sticky xl:top-[4.5rem] xl:block xl:h-[calc(100vh-5.5rem)]">
                <PreviewPane slug={slug} content={content} device={device} onDeviceChange={setDevice} mode="column" />
              </div>
            )}
          </div>
        </div>

        {previewOpen && !isWide && (
          <PreviewPane
            slug={slug}
            content={content}
            device={device}
            onDeviceChange={setDevice}
            mode="overlay"
            onClose={() => setPreviewOpen(false)}
          />
        )}

        <ConfirmDialog
          open={confirmReset}
          title={`Reset the ${schema.label} page?`}
          confirmLabel="Reset to original"
          pending={isPending}
          onConfirm={reset}
          onCancel={() => setConfirmReset(false)}
        >
          Everything you have saved for this page is deleted and the site goes back to the original content. This cannot be
          undone.
        </ConfirmDialog>
      </div>
    </EditorProvider>
  );
}
