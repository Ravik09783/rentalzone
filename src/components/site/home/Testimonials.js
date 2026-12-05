"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Badge, Section, SectionHeading } from "@/components/ui";
import Stars from "./Stars";

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

function ReviewCard({ review }) {
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  return (
    <article className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <Stars rating={rating} />
        <Quote className="size-6 text-brand-200" aria-hidden="true" />
      </div>
      <p className="mt-4 flex-1 text-base leading-relaxed text-ink-800">“{review.comment}”</p>

      <div className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
        {review.avatar ? (
          <img src={review.avatar} alt="" loading="lazy" className="size-11 shrink-0 rounded-full object-cover ring-2 ring-white shadow-card" />
        ) : (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-sm font-bold text-brand-700" aria-hidden="true">
            {initials(review.name)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink-950">{review.name}</p>
          {review.location && <p className="truncate text-xs text-ink-500">{review.location}</p>}
        </div>
      </div>

      {review.itemsRented?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Items rented">
          {review.itemsRented.map((item, i) => (
            <li key={i}>
              <Badge tone="neutral">{item}</Badge>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

const navButton =
  "inline-flex size-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition hover:border-ink-300 hover:bg-ink-50 hover:text-ink-950 disabled:opacity-40";

export default function Testimonials({ title, subtitle, testimonials = [] }) {
  const swiperRef = useRef(null);
  if (testimonials.length === 0) return null;

  return (
    <Section tone="muted" id="reviews">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Reviews" title={title} subtitle={subtitle} align="left" />
        {testimonials.length > 1 && (
          <div className="flex gap-2">
            <button type="button" className={navButton} onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous review">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" className={navButton} onClick={() => swiperRef.current?.slideNext()} aria-label="Next review">
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>

      <Swiper
        modules={[Pagination, Autoplay, A11y, Keyboard]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        autoplay={{ delay: 6000, pauseOnMouseEnter: true, disableOnInteraction: false }}
        loop={testimonials.length > 3}
        className="mt-10 !pb-12 [&_.swiper-pagination]:!bottom-0"
        style={{
          "--swiper-pagination-color": "var(--color-brand-600)",
          "--swiper-pagination-bullet-inactive-color": "var(--color-ink-400)",
          "--swiper-pagination-bullet-inactive-opacity": "0.6",
          "--swiper-pagination-bullet-horizontal-gap": "5px",
        }}
      >
        {testimonials.map((review, i) => (
          <SwiperSlide key={i} className="!h-auto">
            <ReviewCard review={review} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}
