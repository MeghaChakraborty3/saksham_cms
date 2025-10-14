"use client";
import React, { useEffect, useRef, useState } from "react";

type Variant = {
  src: string;
  label?: string;
};

type GalleryItem = {
  src: string;
  alt?: string;
  title: string;
  variants?: Variant[];
};

const items: GalleryItem[] = [
  {
    src: "assets/images/gallery(1).jpg",
    alt: "Mixology",
    title: "Mixology Training",
    variants: [
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
    ],
  },
  {
    src: "assets/images/gallery(2).png",
    alt: "Product Innovation",
    title: "Product Innovation",
    variants: [
      { src: "assets/images/gallery(2).png", label: "Front" },
      { src: "assets/images/gallery(2)-alt1.png", label: "Side" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
    ],
  },
  {
    src: "assets/images/gallery(3).jpg",
    alt: "Tasting Session",
    title: "Tasting Session",
    variants: [
      { src: "assets/images/gallery(3).jpg", label: "Wide" },
      { src: "assets/images/gallery(3)-alt1.jpg", label: "Guests" },
    ],
  },
  {
    src: "assets/images/gallery(4).jpg",
    alt: "Live Demonstrations",
    title: "Live Demonstrations",
    variants: [
      { src: "assets/images/gallery(4).jpg", label: "Stage" },
      { src: "assets/images/gallery(4)-alt1.jpg", label: "Action" },
      { src: "assets/images/gallery(1).jpg", label: "Main" },
      { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
      { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
    ],
  },
];

export default function GalleryWithModal() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0); // current item index
  const [activeVariant, setActiveVariant] = useState<number>(0); // current variant index

  // remember last-selected variant per item
  const [selectedVariantMap, setSelectedVariantMap] = useState<
    Record<number, number>
  >({});

  const modalRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedEl = useRef<HTMLElement | null>(null);

  // sync activeVariant with saved variant for activeIndex
  useEffect(() => {
    const saved = selectedVariantMap[activeIndex];
    setActiveVariant(typeof saved === "number" ? saved : 0);
  }, [activeIndex, selectedVariantMap]);

  // keyboard: left/right change variant, Esc closes
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        variantNext();
      } else if (e.key === "ArrowLeft") {
        variantPrev();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, activeIndex, activeVariant]);

  // cleanup body overflow on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // focus trap for modal
  useEffect(() => {
    if (!open) return;
    previouslyFocusedEl.current = document.activeElement as HTMLElement | null;
    const focusable = modalRef.current?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !modalRef.current) return;
      const focusableEls = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));

      if (focusableEls.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusableEls[0];
      const last = focusableEls[focusableEls.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", handleTab);
    return () => {
      document.removeEventListener("keydown", handleTab);
      if (previouslyFocusedEl.current && previouslyFocusedEl.current.focus) {
        previouslyFocusedEl.current.focus();
      }
    };
  }, [open]);

  // helpers to get variants array for item
  const getVariantsForIndex = (idx: number) => {
    const item = items[idx];
    return item.variants && item.variants.length > 0
      ? item.variants
      : [{ src: item.src, label: item.title }];
  };

  // open modal (resets to variant 0 unless saved)
  const openModal = (idx: number, variantIdx = 0) => {
    setSelectedVariantMap((m) => ({ ...m, [idx]: variantIdx }));
    setActiveIndex(idx);
    setActiveVariant(variantIdx);
    setOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setOpen(false);
    document.body.style.overflow = "";
  };

  // variant navigation (inside modal). clicking big image will call variantNext()
  const variantNext = () => {
    const variants = getVariantsForIndex(activeIndex);
    const next = (activeVariant + 1) % variants.length;
    setActiveVariant(next);
    setSelectedVariantMap((m) => ({ ...m, [activeIndex]: next }));
  };
  const variantPrev = () => {
    const variants = getVariantsForIndex(activeIndex);
    const prev = (activeVariant - 1 + variants.length) % variants.length;
    setActiveVariant(prev);
    setSelectedVariantMap((m) => ({ ...m, [activeIndex]: prev }));
  };

  // item navigation (previous/next item)
  const goNextItem = () => {
    setActiveIndex((i) => {
      const next = (i + 1) % items.length;
      const saved = selectedVariantMap[next];
      const v = typeof saved === "number" ? saved : 0;
      setActiveVariant(v);
      setSelectedVariantMap((m) => ({ ...m, [next]: v }));
      return next;
    });
  };
  const goPrevItem = () => {
    setActiveIndex((i) => {
      const prev = (i - 1 + items.length) % items.length;
      const saved = selectedVariantMap[prev];
      const v = typeof saved === "number" ? saved : 0;
      setActiveVariant(v);
      setSelectedVariantMap((m) => ({ ...m, [prev]: v }));
      return prev;
    });
  };

  const chooseVariantForActiveItem = (variantIdx: number) => {
    setSelectedVariantMap((m) => ({ ...m, [activeIndex]: variantIdx }));
    setActiveVariant(variantIdx);
  };

  const activeItem = items[activeIndex];
  const variants = getVariantsForIndex(activeIndex);
  const safeActiveVariant = Math.max(
    0,
    Math.min(activeVariant, variants.length - 1)
  );

  // displayed values
  const displayedSrc = variants[safeActiveVariant].src;
  const displayedAlt = activeItem.alt ?? activeItem.title;
  const displayedLabel = variants[safeActiveVariant]?.label ?? activeItem.title;

  return (
    <>
      {/* Gallery Grid (unchanged) */}
      <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container mx-auto px-4">
          <div className="pb-8 md:pb-12 text-center">
            <h2 className="sec-title">Gallery</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {items.map((it, idx) => (
              <article
                key={idx}
                className="group border-2 border-btn rounded-sm bg-white cursor-pointer"
                aria-label={`Open ${it.title}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(idx, 0);
                  }
                }}
                onClick={() => openModal(idx, 0)}
              >
                <div
                  className="overflow-hidden"
                  style={{ background: "#f8f3ec" }}
                >
                  <div className="relative h-56 sm:h-64 md:h-80 4xl:!h-100">
                    <img
                      src={it.src}
                      alt={it.alt ?? it.title}
                      className="object-cover w-full h-full border-b-2 border-btn"
                      loading="lazy"
                    />
                  </div>

                  <div className="bg-white px-3 py-3 border-t border-btn text-center">
                    <span className="text-base md:text-lg 4xl:!text-2xl font-semibold text-black tracking-wide">
                      {it.title}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* modal box */}
          <div
            ref={modalRef}
            className="relative z-10 max-w-6xl w-full bg-white rounded-lg shadow-xl overflow-hidden"
          >
            {/* header: show item + variant counters */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200">
              <div className="flex items-start gap-4">
                <div>
                  <h3
                    id="gallery-modal-title"
                    className="text-lg font-semibold"
                  >
                    {activeItem.title}
                  </h3>
                  <div className="text-sm text-darkgray">
                    Variant - {safeActiveVariant + 1} / {variants.length}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={closeModal}
                  aria-label="Close"
                  className="px-2 py-1 rounded hover:bg-gray cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* content: image with variant arrows and thumbnails inside modal only */}
            <div className="p-4 md:p-6 overflow-y-auto ">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="md:flex-1 flex items-center justify-center">
                  <div className="relative w-full flex items-center justify-center">
                    {/* variant prev */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        variantPrev();
                      }}
                      aria-label="Previous variant"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer "
                    >
                      ‹
                    </button>

                    {/* BIG IMAGE: clicking it advances to next variant */}
                    <img
                      src={displayedSrc}
                      alt={displayedAlt}
                      className=" h-[25vh] sm:h-[40vh] lg:h-[60vh] object-cover w-full cursor-pointer rounded-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        variantNext();
                      }}
                      loading="eager"
                    />

                    {/* variant next */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        variantNext();
                      }}
                      aria-label="Next variant"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow  cursor-pointer"
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* right column: details & item navigation */}
                <div className="md:w-70">
                  <div className="mb-3">
                    <h4 className="font-medium">{activeItem.title}</h4>
                    <p
                      id="gallery-modal-desc"
                      className="text-sm text-darkgray"
                    >
                      {displayedLabel}
                    </p>
                  </div>

                  {/* variant thumbnails INSIDE modal only */}
                  <div className="mt-4">
                    <p className="text-sm font-semibold mb-2">More Images </p>
                    <div className="grid grid-cols-3 gap-2 overflow-y-auto h-[15vh] sm:h-[25vh]  lg:h-[45vh] ">
                      {variants.map((v, vi) => (
                        <button
                          key={vi}
                          onClick={() => chooseVariantForActiveItem(vi)}
                          className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border ${
                            vi === safeActiveVariant
                              ? "border-btn border-2  ring-btn"
                              : "border-gray-200"
                          } bg-white`}
                          aria-label={`Select variant ${v.label ?? vi + 1}`}
                        >
                          <img
                            src={v.src}
                            alt={v.label ?? `variant ${vi + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* <div className="mt-4 md:mt-10 flex gap-2">
                    <button
                      onClick={goPrevItem}
                      className="flex-1 py-2 rounded border border-gray hover:bg-gray-50 cursor-pointer"
                    >
                      Previous Item
                    </button>
                    <button
                      onClick={goNextItem}
                      className="flex-1 py-2 rounded bg-btn text-white hover:opacity-90 cursor-pointer"
                    >
                      Next Item
                    </button>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
