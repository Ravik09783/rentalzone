"use client";

import { Button } from "@/components/ui";
import { useQuote } from "./QuoteProvider";

// A content button that opens the quote drawer instead of following a link.
// Any extra props go to <Button>.
export default function OpenQuoteButton({ children, ...props }) {
  const { open } = useQuote();
  return (
    <Button onClick={open} {...props}>
      {children}
    </Button>
  );
}
