import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PHOTO_CHAPTERS, type PhotoGalleryImage } from "@/data/siteContent";
import { cls } from "@/lib/utils";

const NAVBAR_SCROLL_OFFSET = -24;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function FotoGalleryPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const chapterIndex = PHOTO_CHAPTERS.findIndex((item) => item.slug === slug);
  const chapter = chapterIndex >= 0 ? PHOTO_CHAPTERS[chapterIndex] : undefined;

  useEffect(() => {
    setLightboxIndex(null);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [slug, lenis]);

  useEffect(() => {
    if (!chapter) return;
    const prevTitle = document.title;
    document.title = `${chapter.title} – Fotos | FILMEUNDSO MULTIMEDIA`;
    return () => {
      document.title = prevTitle;
    };
  }, [chapter]);

  useEffect(() => {
    if (lightboxIndex === null || !chapter) return;
    const count = chapter.images.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (count > 1 && event.key === "ArrowLeft") {
        setLightboxIndex((current) => (current === null ? null : (current - 1 + count) % count));
      } else if (count > 1 && event.key === "ArrowRight") {
        setLightboxIndex((current) => (current === null ? null : (current + 1) % count));
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, chapter]);

  if (!chapter) {
    return <Navigate to="/" replace />;
  }

  const images: PhotoGalleryImage[] = chapter.images;
  const isSingle = images.length === 1;
  const prevChapter =
    PHOTO_CHAPTERS[(chapterIndex - 1 + PHOTO_CHAPTERS.length) % PHOTO_CHAPTERS.length];
  const nextChapter = PHOTO_CHAPTERS[(chapterIndex + 1) % PHOTO_CHAPTERS.length];
  const activeImage = lightboxIndex !== null ? images[lightboxIndex] : null;

  const handleBackToFotos = () => {
    navigate("/");
    window.setTimeout(() => {
      const element = document.getElementById("foto");
      if (!element) return;
      if (lenis) {
        lenis.scrollTo(element, {
          offset: NAVBAR_SCROLL_OFFSET,
          immediate: Boolean(reduceMotion),
        });
      } else {
        const top = element.getBoundingClientRect().top + window.scrollY + NAVBAR_SCROLL_OFFSET;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    }, 180);
  };

  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />

      <section
        aria-label={`Fotokapitel ${chapter.title}`}
        className="relative pt-25 md:pt-30 pb-20 bg-background text-foreground"
      >
        <div className="w-content-width mx-auto flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <button
              type="button"
              onClick={handleBackToFotos}
              className="group card inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-accent cursor-pointer"
            >
              <ArrowLeft
                className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Zurück zu Fotos</span>
            </button>

            <div className="px-3 py-1 mt-2 text-sm card rounded w-fit">
              <p>Fotos</p>
            </div>

            <TextAnimation
              key={chapter.slug}
              text={chapter.title}
              variant="slide-up"
              gradientText={false}
              tag="h1"
              className="bg-gradient-to-r from-black to-[#9e0001] bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] text-5xl md:text-7xl 2xl:text-8xl leading-[1.1] font-semibold text-center text-balance"
            />

            <p className="text-sm md:text-base text-foreground/60">
              {images.length === 1 ? "1 Foto" : `${images.length} Fotos`}
            </p>

            <nav
              aria-label="Fotokapitel"
              className="flex flex-wrap items-center justify-center gap-2 mt-2"
            >
              {PHOTO_CHAPTERS.map((item) => {
                const isActive = item.slug === chapter.slug;
                return (
                  <Link
                    key={item.slug}
                    to={`/fotos/${item.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    className={cls(
                      "rounded-full px-4 py-2 text-sm font-medium transition-opacity",
                      isActive
                        ? "primary-button text-primary-cta-text"
                        : "card text-foreground hover:opacity-80",
                    )}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          <ScrollReveal key={chapter.slug} variant="slide-up" className="w-full">
            {isSingle ? (
              <div className="max-w-[58rem] mx-auto">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`${images[0].imageAlt} vergrössern`}
                  className="group relative block w-fit max-w-full mx-auto overflow-hidden rounded-[var(--radius)] card cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <img
                    src={images[0].imageSrc}
                    alt={images[0].imageAlt}
                    loading="eager"
                    decoding="async"
                    style={
                      images[0].imagePosition
                        ? { objectPosition: images[0].imagePosition }
                        : undefined
                    }
                    className="block w-auto max-w-full h-auto max-h-[75svh] object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 inline-flex size-10 items-center justify-center rounded-full bg-foreground/65 text-primary-cta-text backdrop-blur-md opacity-90 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300"
                  >
                    <Maximize2 className="size-4" strokeWidth={2} />
                  </span>
                </button>
                {images[0].caption && (
                  <p className="mt-3 text-center text-sm text-foreground/70">
                    {images[0].caption}
                  </p>
                )}
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5">
                {images.map((image, index) => (
                  <figure
                    key={`${chapter.slug}-${image.imageSrc}`}
                    className="break-inside-avoid mb-4 md:mb-5"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`${image.imageAlt} vergrössern`}
                      className="group relative block w-full overflow-hidden rounded-[var(--radius)] card cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <img
                        src={image.imageSrc}
                        alt={image.imageAlt}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        style={
                          image.imagePosition
                            ? { objectPosition: image.imagePosition }
                            : undefined
                        }
                        className="block w-full h-auto object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground/65 text-primary-cta-text backdrop-blur-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                      >
                        <Maximize2 className="size-4" strokeWidth={2} />
                      </span>
                    </button>
                    {image.caption && (
                      <figcaption className="mt-2 px-1 text-sm text-foreground/70">
                        {image.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </ScrollReveal>

          <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-foreground/10">
            <Link
              to={`/fotos/${prevChapter.slug}`}
              className="card inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-foreground hover:opacity-80 transition-opacity"
            >
              <ChevronLeft className="size-4" strokeWidth={2} aria-hidden="true" />
              <span>{prevChapter.title}</span>
            </Link>

            <button
              type="button"
              onClick={handleBackToFotos}
              className="inline-flex items-center gap-1.5 text-sm text-foreground/75 hover:text-accent transition-colors cursor-pointer"
            >
              <span>Alle Kapitel</span>
            </button>

            <Link
              to={`/fotos/${nextChapter.slug}`}
              className="primary-button inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-primary-cta-text hover:opacity-90 transition-opacity"
            >
              <span>{nextChapter.title}</span>
              <ChevronRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeImage && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${chapter.title} – Bild ${lightboxIndex + 1} von ${images.length}`}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-1100 flex items-center justify-center bg-foreground/92 p-4 md:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Schliessen"
              className="absolute right-4 top-4 md:right-6 md:top-6 z-10 inline-flex size-11 items-center justify-center rounded-full bg-background/15 text-primary-cta-text border border-background/25 backdrop-blur-md transition-colors hover:bg-background/25 cursor-pointer"
            >
              <X className="size-5" strokeWidth={2} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
                  }}
                  aria-label="Vorheriges Bild"
                  className="absolute left-3 md:left-6 z-10 inline-flex size-11 items-center justify-center rounded-full bg-background/15 text-primary-cta-text border border-background/25 backdrop-blur-md transition-colors hover:bg-background/25 cursor-pointer"
                >
                  <ChevronLeft className="size-5" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % images.length);
                  }}
                  aria-label="Nächstes Bild"
                  className="absolute right-3 md:right-6 z-10 inline-flex size-11 items-center justify-center rounded-full bg-background/15 text-primary-cta-text border border-background/25 backdrop-blur-md transition-colors hover:bg-background/25 cursor-pointer"
                >
                  <ChevronRight className="size-5" strokeWidth={2} />
                </button>
              </>
            )}

            <motion.div
              key={`${chapter.slug}-lightbox-${activeImage.imageSrc}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="flex flex-col items-center gap-3 max-w-[92vw]"
            >
              <img
                src={activeImage.imageSrc}
                alt={activeImage.imageAlt}
                className="max-h-[82svh] max-w-[92vw] w-auto h-auto rounded-[var(--radius)] object-contain shadow-2xl"
              />
              <div className="flex items-center gap-3 text-sm text-primary-cta-text/85">
                <span>{activeImage.caption ?? chapter.title}</span>
                {images.length > 1 && (
                  <span className="tabular-nums opacity-70">
                    {lightboxIndex + 1} / {images.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StyleProvider>
  );
}
