import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-950 px-6 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
      <div className="relative">
        <Link href="/" className="inline-block">

          <img src="/rental_logo.png" alt="Rental Zone" className="mx-auto h-10 w-auto" />
        </Link>
        <p className="mt-12 font-display text-[7rem] font-bold leading-none text-gradient-brand sm:text-[9rem]">404</p>
        <h1 className="mt-4 text-2xl text-white sm:text-3xl">This page isn&apos;t here</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-300">The link may be old, or the page may have moved. Our equipment, however, is exactly where you need it.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" icon={<Home />}>
            Go to the home page
          </Button>
          <Button href="/products" variant="outline-light" icon={<ArrowLeft />}>
            Browse equipment
          </Button>
        </div>
      </div>
    </main>
  );
}
