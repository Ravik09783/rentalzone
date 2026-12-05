"use client";

import { FileClock } from "lucide-react";
import { Button } from "@/components/ui";
import { formatDateTime } from "./utils";

// Offers to bring back unsaved changes kept on this device.
export default function DraftBanner({ draft, onRestore, onDiscard }) {
  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 sm:flex-row sm:items-center"
    >
      <FileClock className="size-5 shrink-0 text-amber-600" />
      <p className="flex-1">
        <span className="font-semibold">Unsaved draft found.</span> You made changes on this device{" "}
        <span suppressHydrationWarning>on {formatDateTime(draft.at)}</span> that were never saved.
      </p>
      <div className="flex gap-2">
        <Button size="xs" shape="rounded" onClick={onRestore}>
          Restore draft
        </Button>
        <Button size="xs" shape="rounded" variant="outline" onClick={onDiscard}>
          Discard
        </Button>
      </div>
    </div>
  );
}
