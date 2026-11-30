import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const actressImages = [
  "/images/portfolio/1.webp",
  "/images/portfolio/2.webp",
  "/images/portfolio/3.webp",
  "/images/portfolio/4.webp",
  "/images/portfolio/5.webp",
  "/images/portfolio/6.webp",
  "/images/portfolio/7.webp",
  "/images/portfolio/8.webp",
  "/images/portfolio/9.webp",
  "/images/portfolio/10.webp",
  "/images/portfolio/11.webp",
  "/images/portfolio/12.webp",
  "/images/portfolio/13.webp",
  "/images/portfolio/14.webp",
  "/images/portfolio/15.webp",
  "/images/portfolio/16.webp",
  "/images/portfolio/17.webp",
  "/images/portfolio/18.webp",
  "/images/portfolio/19.webp",
  "/images/portfolio/20.webp",
];

function Portfolio() {
  return (
    <section className="bg-primary-1 px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14">
          <span className="mb-5 inline-flex rounded-full border border-[#29292F] px-5 py-2.5 font-body text-sm text-light-grey">
            Our Portfolio
          </span>

          <h2 className="font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Faces that make
            <span className="text-primary-2"> an impact.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {actressImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="group relative h-[420px] overflow-hidden rounded-[28px] sm:h-[480px] lg:h-[520px]"
            >
              <img
                src={image}
                alt={`Portfolio photograph ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-md transition-all duration-300 group-hover:border-primary-2 group-hover:bg-primary-2">
                <ArrowUpRight
                  size={24}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
