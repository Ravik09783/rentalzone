"use client";

import { Component, useEffect, useState } from "react";
import Header from "@/components/site/Header";
import TopBar from "@/components/site/TopBar";
import Footer from "@/components/site/Footer";
import FloatingContact from "@/components/site/FloatingContact";
import QuoteProvider from "@/components/site/quote/QuoteProvider";
import HomeView from "@/components/site/HomeView";
import AboutView from "@/components/site/AboutView";
import ServicesView from "@/components/site/ServicesView";
import ProductsView from "@/components/site/ProductsView";
import GalleryView from "@/components/site/GalleryView";
import ContactView from "@/components/site/ContactView";
import TermsView from "@/components/site/TermsView";
import LocalHubView from "@/components/site/local/LocalHubView";
import { PREVIEW_MESSAGE, PREVIEW_READY_MESSAGE } from "@/components/admin/editor/previewProtocol";

// The page shell of the public site, fed by the editor through postMessage.
// Each part sits in its own error boundary so a view that is mid-rewrite only
// blanks its own area.
const VIEWS = {
  home: HomeView,
  about: AboutView,
  services: ServicesView,
  products: ProductsView,
  gallery: GalleryView,
  contact: ContactView,
  terms: TermsView,
  local: LocalHubView,
};

export default function PreviewFrame({ slug, initialSite, initialContent }) {
  const [data, setData] = useState({ site: initialSite, content: initialContent, version: 0 });
  const viewSlug = slug === "site" ? "home" : slug;
  const View = VIEWS[viewSlug];

  // Receive content from the editor; tell it we are ready for the first message.
  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin) return;
      const msg = e.data;
      if (!msg || msg.type !== PREVIEW_MESSAGE || msg.slug !== slug) return;
      setData((prev) => ({
        site: slug === "site" ? (msg.site ?? msg.content ?? prev.site) : (msg.site ?? prev.site),
        content: slug === "site" ? prev.content : (msg.content ?? prev.content),
        version: prev.version + 1,
      }));
    };
    window.addEventListener("message", onMessage);
    if (window.parent !== window) {
      window.parent.postMessage({ type: PREVIEW_READY_MESSAGE, slug }, window.location.origin);
    }
    return () => window.removeEventListener("message", onMessage);
  }, [slug]);

  // No navigating away inside the preview; in-page (#section) links still work.
  useEffect(() => {
    const onClick = (e) => {
      const anchor = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (href.startsWith("#")) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const onSubmit = (e) => e.preventDefault();
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  const { site, content, version } = data;

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col bg-ink-950 pb-16 pt-6 md:pb-0 [&_header]:top-6!">
        <Boundary name="header" resetKey={version}>
          <TopBar site={site} />
          <Header site={site} />
        </Boundary>
        <main className="flex-1 bg-white">
          <Boundary name="page" resetKey={version}>
            {View ? <View content={content} site={site} /> : <Unavailable>No preview exists for “{slug}”.</Unavailable>}
          </Boundary>
        </main>
        <Boundary name="footer" resetKey={version}>
          <Footer site={site} />
        </Boundary>
      </div>
      <Boundary name="contact buttons" resetKey={version}>
        <FloatingContact site={site} />
      </Boundary>
      <div
        className="fixed inset-x-0 top-0 z-[60] flex h-6 items-center justify-center gap-2 bg-brand-600 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
        aria-label="Preview"
      >
        <span className="size-1.5 animate-pulse rounded-full bg-white" aria-hidden="true" />
        Preview · unsaved changes shown · links disabled
      </div>
    </QuoteProvider>
  );
}

function Unavailable({ children }) {
  return (
    <div className="border-y border-dashed border-amber-300 bg-amber-50 px-6 py-10 text-center">
      <p className="text-sm font-semibold text-amber-900">Preview unavailable for this section</p>
      {children && <p className="mt-1 text-xs text-amber-800/80">{children}</p>}
    </div>
  );
}

class Boundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    // New content arrived: try rendering again.
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    if (this.state.error) {
      return <Unavailable>{`${this.props.name}: ${this.state.error.message}`}</Unavailable>;
    }
    return this.props.children;
  }
}
