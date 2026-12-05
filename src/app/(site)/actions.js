"use server";

import { headers } from "next/headers";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { ENQUIRY_SOURCES } from "@/lib/enquiries";

// Saves an enquiry from the public site (message form or quote list).
// Returns { ok: true, id } or { ok: false, error }. On failure the caller
// should offer WhatsApp as the fallback (see buildWhatsAppMessage).

const LIMITS = { name: 80, phone: 20, email: 120, event_type: 60, venue: 160, message: 2000, items: 50 };

// Best-effort rate limit per IP, per server instance.
const recent = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function tooMany(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v, max) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n), max) : null;
};

export async function submitEnquiry(input) {
  if (!input || typeof input !== "object") return { ok: false, error: "Nothing to send." };

  // Honeypot: real visitors never fill the hidden "website" field.
  if (input.website) return { ok: true, id: null };

  const name = str(input.name, LIMITS.name);
  const phone = str(input.phone, LIMITS.phone);
  const email = str(input.email, LIMITS.email);
  const message = str(input.message, LIMITS.message);
  const event_type = str(input.event_type, LIMITS.event_type);
  const venue = str(input.venue, LIMITS.venue);
  const event_date = /^\d{4}-\d{2}-\d{2}$/.test(input.event_date ?? "") ? input.event_date : null;
  const source = input.source in ENQUIRY_SOURCES ? input.source : "contact";

  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "Please enter a valid phone number." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "That email address doesn't look right." };

  const items = Array.isArray(input.items)
    ? input.items.slice(0, LIMITS.items).map((it) => ({
        name: str(it?.name, 120),
        category: str(it?.category, 80),
        price: str(it?.price, 40),
        qty: num(it?.qty, 999),
        days: num(it?.days, 365),
      })).filter((it) => it.name)
    : [];

  if (!message && items.length === 0) return { ok: false, error: "Please write a message or add equipment to your enquiry." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (tooMany(ip)) return { ok: false, error: "Too many messages in a short time. Please try again later or call us." };

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("enquiries")
      .insert({ name, phone, email: email || null, event_date, event_type: event_type || null, venue: venue || null, message: message || null, items, source })
      .select("id")
      .single();
    if (error) {
      console.error("[enquiries] insert failed:", error.message);
      return { ok: false, error: "We couldn't save your message right now." };
    }
    return { ok: true, id: data.id };
  } catch (error) {
    console.error("[enquiries] insert failed:", error.message);
    return { ok: false, error: "We couldn't save your message right now." };
  }
}
