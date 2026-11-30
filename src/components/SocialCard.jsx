import { useEffect, useState } from "react";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";

function SocialCard({ images, topImage, url }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!images?.length) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (!images?.length) return null;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#29292F] bg-[#111116] p-2 sm:p-3">
      <div className="flex h-[520px] gap-2 sm:h-[600px] sm:gap-3 lg:h-[610px]">
        <div className="flex w-[80%] flex-col gap-2 sm:gap-3">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Instagram profile"
            className="min-h-0 flex-[3] overflow-hidden rounded-xl bg-[#FFFFFF]"
          >
            <img
              src={topImage}
              alt="Social feature"
              className="h-full w-full object-contain"
            />
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on Instagram"
            className="relative min-h-0 flex-[7] overflow-hidden rounded-xl"
          >
            <img
              src={images[activeIndex]}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
            />

            <img
              key={activeIndex}
              src={images[activeIndex]}
              alt="Social gallery"
              className="relative z-10 h-full w-full object-contain transition-opacity duration-500"
            />

            <div className="pointer-events-none absolute inset-5 z-20 rounded-xl border border-white/80 sm:inset-7" />
          </a>
        </div>

        <div className="flex w-[20%] flex-col gap-2 sm:gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                activeIndex === index
                  ? "border-primary-2"
                  : "border-transparent hover:border-white/40"
              }`}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeIndex === index}
            >
              <img
                src={image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
              />

              <img
                src={image}
                alt={`Gallery thumbnail ${index + 1}`}
                className="relative z-10 h-full w-full object-contain"
              />

              {activeIndex === index && (
                <div className="pointer-events-none absolute inset-2 z-20 rounded-md border border-white/80" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between px-3 py-3 text-white">
        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="Like"
            className="transition-transform duration-200 hover:scale-110"
          >
            <Heart
              size={25}
              strokeWidth={1.8}
              className="fill-[#FF4057] text-[#FF4057]"
            />
          </button>

          <button
            type="button"
            aria-label="Comment"
            className="transition-transform duration-200 hover:scale-110"
          >
            <MessageCircle size={25} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            aria-label="Share"
            className="transition-transform duration-200 hover:scale-110"
          >
            <Send size={25} strokeWidth={1.8} />
          </button>
        </div>

        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to image ${index + 1}`}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "scale-110 bg-primary-2"
                  : "bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Save"
          className="transition-transform duration-200 hover:scale-110"
        >
          <Bookmark size={25} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

export default SocialCard;
