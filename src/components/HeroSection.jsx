import { motion } from "framer-motion";
import Button from "../ui/Button";

const firstColumnImages = [
  {
    src: "/images/hero-section/img1.avif",
    alt: "Creative brand identity design",
    height: "h-[280px] md:h-[340px]",
  },
  {
    src: "/images/hero-section/img2.avif",
    alt: "Product branding photography",
    height: "h-[340px] md:h-[400px]",
  },
  {
    src: "/images/hero-section/img3.avif",
    alt: "Creative graphic design",
    height: "h-[280px] md:h-[340px]",
  },
  {
    src: "/images/hero-section/img7.avif",
    alt: "Creative graphic design",
    height: "h-[280px] md:h-[340px]",
  },
  {
    src: "/images/hero-section/img8.avif",
    alt: "Creative graphic design",
    height: "h-[280px] md:h-[340px]",
  },
];

const secondColumnImages = [
  {
    src: "/images/hero-section/img4.avif",
    alt: "Colourful creative artwork",
    height: "h-[340px] md:h-[400px]",
  },
  {
    src: "/images/hero-section/img5.avif",
    alt: "Creative digital artwork",
    height: "h-[280px] md:h-[340px]",
  },
  {
    src: "/images/hero-section/img6.avif",
    alt: "Creative visual campaign",
    height: "h-[340px] md:h-[400px]",
  },
  {
    src: "/images/hero-section/img9.jpeg",
    alt: "Colourful creative artwork",
    height: "h-[340px] md:h-[400px]",
  },
  {
    src: "/images/hero-section/img10.avif",
    alt: "Creative digital artwork",
    height: "h-[280px] md:h-[340px]",
  },
  {
    src: "/images/hero-section/img11.avif",
    alt: "Creative visual campaign",
    height: "h-[340px] md:h-[400px]",
  },
];

function ImageColumn({ images, direction, duration }) {
  const repeatedImages = [...images, ...images];

  return (
    <div className="h-full overflow-hidden">
      <motion.div
        className="flex flex-col gap-4"
        animate={{
          y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
        style={{ willChange: "transform" }}
      >
        {repeatedImages.map((image, index) => (
          <div
            key={`${image.alt}-${index}`}
            className={`w-full shrink-0 overflow-hidden rounded-2xl ${image.height}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="min-h-screen overflow-hidden bg-primary-1 text-white">
      <div className="mx-auto grid min-h-screen max-w-[1920px] grid-cols-1 pt-28 lg:grid-cols-[1fr_1fr] lg:pt-28">
        <div className="flex w-full flex-col justify-center px-5 pb-12 pt-10 sm:px-8 md:px-12 lg:px-10 lg:py-16 xl:px-12">
          <div className="mb-8 flex w-fit items-center rounded-full border border-[#29292F] bg-[#111116] px-5 py-2.5">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-light-grey">
              Independent Creative Studio
            </span>
          </div>

          <h1 className="font-heading text-[clamp(34px,8vw,52px)] font-medium leading-[1.15] tracking-tight sm:text-[clamp(44px,7vw,64px)] lg:text-[clamp(28px,3.2vw,58px)]">
            <span className="block text-white">
              Everybody loves a good story.
            </span>

            <span className="mt-3 block text-primary-2">
              We love to build them.
            </span>
          </h1>

          <p className="mt-7 w-full max-w-none font-body text-base leading-8 text-light-grey sm:text-lg sm:leading-9">
            Cultre Boat is a creative studio specialising in brand strategy and
            digital creation. We bring together ideas, creativity and meaningful
            experiences to build stories that connect brands with people.
          </p>

          <div className="mt-9 flex items-center gap-3 font-body text-xs font-medium uppercase tracking-[0.18em] text-light-grey sm:text-sm mb-8">
            <span className="h-px w-9 shrink-0 bg-primary-2" />
            Strategy. Creativity. Storytelling.
          </div>

          <Button text="What's Your Story?" />
        </div>

        <div className="relative grid h-[650px] grid-cols-2 gap-4 overflow-hidden px-4 pb-8 lg:h-[calc(100vh-7rem)] lg:min-h-[750px] lg:px-5 lg:pb-0">
          <ImageColumn
            images={firstColumnImages}
            direction="up"
            duration={18}
          />

          <ImageColumn
            images={secondColumnImages}
            direction="down"
            duration={22}
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-primary-1 to-transparent lg:h-20" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-primary-1 to-transparent lg:h-20" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
