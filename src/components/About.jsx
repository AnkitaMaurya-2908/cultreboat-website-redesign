import { motion } from "framer-motion";

const principles = [
  {
    number: "01",
    label: "OUR APPROACH",
    title: "Think With Intent.",
    icon: "/images/icons/img1.png",
    description:
      "Every great outcome starts with a clear idea, a strong direction and a reason behind every decision.",
  },
  {
    number: "02",
    label: "OUR MINDSET",
    title: "Create With Purpose.",
    icon: "/images/icons/img2.png",
    description:
      "We bring strategy and creativity together to build experiences that make brands stand out.",
  },
  {
    number: "03",
    label: "OUR PROMISE",
    title: "Deliver With Care.",
    icon: "/images/icons/img3.png",
    description:
      "From the first conversation to the final detail, we believe the execution matters as much as the idea.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-primary-1 px-5 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-primary-2/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-20 flex flex-col gap-8 lg:mb-28 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full">
            <div className="mb-8 flex w-fit items-center rounded-full border border-[#29292F] bg-[#111116] px-5 py-2.5">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-light-grey">
                A Little About Us
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full font-heading text-[clamp(42px,7vw,92px)] font-medium leading-[1.08] tracking-tight"
            >
              We don't just make
              <span className="block text-primary-2">things look good.</span>
              We make them
              <span className="block">mean something.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:max-w-md lg:shrink-0 lg:pb-3"
          >
            <p className="w-full font-body text-base leading-8 text-light-grey sm:text-lg">
              We're Cultre Boat — an independent creative studio bringing
              strategy, creativity and digital experiences together to build
              brands with a story worth remembering.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-10 md:grid-cols-2 xl:grid-cols-3">
          {principles.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#111116] p-8 transition-colors duration-500 ease-in-out hover:bg-primary-2 sm:min-h-[390px] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium tracking-[0.2em] text-primary-2 transition-colors duration-500 group-hover:text-white">
                    {item.label}
                  </span>
                </div>

                <motion.img
                  src={item.icon}
                  alt=""
                  className="mt-7 h-16 w-16 object-contain"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div>
                <h3 className="font-heading text-2xl font-medium text-white transition-colors duration-500 sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-sm font-body text-base leading-8 text-light-grey transition-colors duration-500 group-hover:text-white/90">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
