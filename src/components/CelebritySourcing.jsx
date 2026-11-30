import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const celebrities = [
  {
    name: "Vamika",
    category: "Brand Campaign",
    image: "/images/celebrity-sourcing/vamika1.jpeg",
  },
  {
    name: "Janvi Kapoor",
    category: "Fashion Campaign",
    image: "/images/celebrity-sourcing/janvikapoor1.jpeg",
  },
  {
    name: "Vamika",
    category: "Brand Collaboration",
    image: "/images/celebrity-sourcing/vamika2.jpeg",
  },
  {
    name: "Janvi Kapoor",
    category: "Celebrity Endorsement",
    image: "/images/celebrity-sourcing/janvikapoor2.jpeg",
  },
  {
    name: "Janvi Kapoor",
    category: "Celebrity Endorsement",
    image: "/images/celebrity-sourcing/janvikapoor3.jpeg",
  },
  {
    name: "Vamika",
    category: "Campaign Shoot",
    image: "/images/celebrity-sourcing/vamika3.jpeg",
  },
];

const GAP = 20;
const AUTO_SCROLL_SPEED = 0.5;

function CelebritySourcing() {
  const sliderRef = useRef(null);
  const animationFrameRef = useRef(null);
  const isInteracting = useRef(false);
  const interactionTimeout = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const duplicatedCelebrities = [...celebrities, ...celebrities];

  const updateActiveDot = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = slider.querySelectorAll("[data-celebrity-card]");
    const sliderCenter =
      slider.getBoundingClientRect().left + slider.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(sliderCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index % celebrities.length;
      }
    });

    setActiveIndex(closestIndex);
  };

  // Pause automatic scrolling temporarily after manual interaction
  const pauseTemporarily = () => {
    isInteracting.current = true;

    clearTimeout(interactionTimeout.current);

    interactionTimeout.current = setTimeout(() => {
      isInteracting.current = false;
    }, 2500);
  };

  // Manual arrow navigation
  const scrollSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.querySelector("[data-celebrity-card]");
    if (!firstCard) return;

    const distance = firstCard.offsetWidth + GAP;

    pauseTemporarily();

    slider.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  // Navigate through pagination dots
  const goToSlide = (index) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = slider.querySelectorAll("[data-celebrity-card]");
    const card = cards[index];

    if (!card) return;

    pauseTemporarily();

    const sliderCenter =
      slider.getBoundingClientRect().left + slider.clientWidth / 2;

    const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2;

    slider.scrollBy({
      left: cardCenter - sliderCenter,
      behavior: "smooth",
    });
  };

  // Automatic continuous scrolling
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let lastUpdate = 0;

    const animate = (timestamp) => {
      if (!isPaused && !isInteracting.current) {
        const halfWidth = slider.scrollWidth / 2;

        slider.scrollLeft += AUTO_SCROLL_SPEED;

        // Seamless loop
        if (slider.scrollLeft >= halfWidth) {
          slider.scrollLeft -= halfWidth;
        }

        // Update active dot periodically
        if (timestamp - lastUpdate > 100) {
          updateActiveDot();
          lastUpdate = timestamp;
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPaused]);

  // Update active dot during manual scrolling
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener("scroll", updateActiveDot, {
      passive: true,
    });

    return () => {
      slider.removeEventListener("scroll", updateActiveDot);
    };
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      clearTimeout(interactionTimeout.current);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <section
      id="celebrity-sourcing"
      className="overflow-hidden bg-primary-1 py-24 text-white lg:py-32"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-14 max-w-[1500px] px-5 sm:px-10 lg:mb-20 lg:px-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-8 flex w-fit items-center rounded-full border border-[#29292F] bg-[#111116] px-5 py-2.5">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-light-grey">
                Celebrity Sourcing
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-heading text-[clamp(38px,6vw,76px)] font-medium leading-tight tracking-tight"
            >
              Star Power.
              <span className="text-primary-2"> Real Impact.</span>
            </motion.h2>
          </div>

          <p className="max-w-sm font-body text-base leading-8 text-light-grey sm:text-right">
            Bringing brands and influential personalities together to create
            stories people remember.
          </p>
        </div>
      </div>

      {/* Celebrity Slider */}
      <div className="relative">
        {/* Left Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-primary-1 to-transparent sm:w-10 lg:w-16" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-primary-1 to-transparent sm:w-10 lg:w-16" />

        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => scrollSlider("left")}
          aria-label="Previous images"
          className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111116]/80 text-white backdrop-blur-md transition-all duration-300 hover:border-primary-2 hover:bg-primary-2 sm:left-6 lg:left-10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => scrollSlider("right")}
          aria-label="Next images"
          className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111116]/80 text-white backdrop-blur-md transition-all duration-300 hover:border-primary-2 hover:bg-primary-2 sm:right-6 lg:right-10"
        >
          <ChevronRight size={24} />
        </button>

        {/* Scrollable Images */}
        <div
          ref={sliderRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={pauseTemporarily}
          onWheel={pauseTemporarily}
          className="flex gap-5 overflow-x-auto px-5 sm:px-10 lg:px-16 scrollbar-hide"
        >
          {duplicatedCelebrities.map((celebrity, index) => (
            <div
              key={`${celebrity.image}-${index}`}
              data-celebrity-card
              className="group relative h-[500px] w-[calc(100vw-40px)] shrink-0 overflow-hidden rounded-[28px] sm:h-[620px] sm:w-[calc((100vw-100px)/2)] lg:h-[760px] lg:w-[calc((100vw-176px)/2)]"
            >
              <img
                src={celebrity.image}
                alt={celebrity.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-4 p-5 sm:p-8">
                <div>
                  <p className="mb-2 font-body text-xs uppercase tracking-[0.2em] text-primary-2">
                    {celebrity.category}
                  </p>

                  <h3 className="font-heading text-2xl font-medium sm:text-3xl">
                    {celebrity.name}
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-2 text-white">
                  <ArrowUpRight size={21} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {celebrities.map((celebrity, index) => (
            <button
              key={celebrity.image}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to image ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-primary-2"
                  : "w-2 bg-white/30 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CelebritySourcing;
