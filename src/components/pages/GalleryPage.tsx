"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { InView } from "@/components/motion/InView";
import { StateBlock } from "@/components/ui/StateBlock";
import { Eyebrow, GradientText } from "@/components/ui/SectionHeader";
import { CONFIRM_COPY, EMPTY_STATE_COPY } from "@/constants/copy";
import { GALLERY_IMAGES } from "@/data/gallery";
import { IMAGE_ALT } from "@/data/imageAlt";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HiOutlineZoomIn } from "react-icons/hi";
import { GiLotus } from "react-icons/gi";

/**
 * Gallery page - images only. No captions, categories, or filters:
 * a clean grid, hover zoom, and a fullscreen lightbox on click.
 */
export function GalleryPage() {
  const images = GALLERY_IMAGES ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const active = activeIndex === null ? null : images[activeIndex];
  const isOpen = activeIndex !== null && images.length > 0;

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setActiveIndex((prev) => {
        if (prev === null || images.length === 0) return prev;
        return (prev + dir + images.length) % images.length;
      });
    },
    [images.length],
  );

  // Scroll lock + keyboard controls while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    // Move focus into the lightbox for keyboard/screen-reader users.
    const t = window.setTimeout(
      () => lightboxRef.current?.focus(),
      30,
    );
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  return (
    <div className="relative overflow-hidden bg-[#041a1b] text-white">
      {/* Hero */}
      <section
        aria-labelledby="gallery-page-title"
        className="relative flex min-h-[62vh] items-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/web/gym-floor.jpg"
            alt={IMAGE_ALT["/images/web/gym-floor.jpg"] ?? "Dumbbell rack on the gym floor"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041a1b] via-[#0a4243]/55 to-black/45" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#041a1b] to-transparent" />
        </div>

        <div className="container relative z-10 pb-14 pt-36 md:pt-40">
          <InView>
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-white/60 sm:text-xs"
            >
              <Link
                href="/"
                className="rounded transition-colors hover:text-[#fdd693]"
              >
                Home
              </Link>
              <span aria-hidden="true" className="h-px w-3 bg-[#fdd693]/60" />
              <span aria-current="page" className="text-[#fdd693]">
                Gallery
              </span>
            </nav>

            <Eyebrow icon={<GiLotus aria-hidden="true" className="h-4 w-4" />}>
              Gallery
            </Eyebrow>

            <h1
              id="gallery-page-title"
              className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tighter sm:text-6xl md:text-7xl"
            >
              Every Angle,{" "}
              <GradientText>Every Ritual.</GradientText>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Tap any photo to view it full screen.
            </p>
          </InView>
        </div>
      </section>

      {/* Images-only grid */}
      <section
        aria-label="Photo gallery"
        className="relative overflow-hidden py-16 md:py-20"
      >
        <div
          aria-hidden="true"
          className="ambient-glow -left-20 top-1/4 h-72 w-72 bg-[#0a4243]/50 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="ambient-glow bottom-1/3 -right-16 h-72 w-72 bg-[#fdd693]/10 blur-[100px]"
        />

        <div className="container relative z-10">
          {images.length === 0 ? (
            <StateBlock
              title={EMPTY_STATE_COPY.galleryPageNone}
              body={EMPTY_STATE_COPY.galleryPageNoneHint}
            />
          ) : (
            <ul
              className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
              aria-label="Gallery photos"
            >
              {images.map((image, index) => (
                <li key={image.id}>
                  <InView delay={Math.min(index * 40, 280)}>
                    <GalleryTile
                      image={image.image}
                      title={image.title}
                      onOpen={() => setActiveIndex(index)}
                    />
                  </InView>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-[0.2em]">
            <Link
              href="/facilities"
              className="rounded-lg text-[#fdd693] transition-colors hover:text-[#fff0d0]"
            >
              Explore All Facilities
            </Link>
            <Link
              href="/#contact"
              className="rounded-lg text-[#fdd693] transition-colors hover:text-[#fff0d0]"
            >
              Plan a Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen lightbox */}
      {active ? (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          tabIndex={-1}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-fade-in outline-none"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close full screen view"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#fdd693] hover:bg-[#fdd693] hover:text-[#0a4243] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdd693]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label={CONFIRM_COPY.prevImage}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#fdd693] hover:bg-[#fdd693] hover:text-[#0a4243] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdd693] sm:left-6 sm:h-12 sm:w-12"
          >
            <FaChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label={CONFIRM_COPY.nextImage}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#fdd693] hover:bg-[#fdd693] hover:text-[#0a4243] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdd693] sm:right-6 sm:h-12 sm:w-12"
          >
            <FaChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>

          <figure
            key={active.image}
            className="animate-scale-in relative h-[78vh] w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.image}
              alt={IMAGE_ALT[active.image] ?? active.title}
              fill
              sizes="100vw"
              loading="eager"
              className="object-contain"
            />
          </figure>

          <p
            aria-hidden="true"
            className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-semibold tabular-nums text-white/80 backdrop-blur-md"
          >
            {(activeIndex ?? 0) + 1} / {images.length}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/** Image-only tile: hover zoom + expand affordance, click opens the lightbox. */
function GalleryTile({
  image,
  title,
  onOpen,
}: {
  image: string;
  title: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${title} full screen`}
      className="group relative block h-40 w-full overflow-hidden rounded-2xl border border-[#fdd693]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdd693] sm:h-48 md:h-56 lg:h-64"
    >
      <Image
        src={image}
        alt={IMAGE_ALT[image] ?? title}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        loading="lazy"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/35"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/0 transition-all duration-300 group-hover:ring-[#fdd693]/40"
      />
      <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#fdd693]/60 bg-black/50 text-[#fdd693] backdrop-blur-md transition-colors duration-300 group-hover:bg-[#fdd693] group-hover:text-[#0a4243]">
          <HiOutlineZoomIn aria-hidden="true" className="h-5 w-5" />
        </span>
      </span>
    </button>
  );
}

export default GalleryPage;
