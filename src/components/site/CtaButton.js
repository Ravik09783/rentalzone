"use client";

import Button from "@/components/ui/Button";

// Deprecated: use <Button href=…> from "@/components/ui". Kept so pages that
// have not been redesigned yet keep working with their own classes.
export default function CtaButton({ href, children, className, whileHover, whileTap, ...props }) {
  void whileHover;
  void whileTap;
  return (
    <Button href={href} variant="unstyled" className={className} {...props}>
      {children}
    </Button>
  );
}
