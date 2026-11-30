import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";

import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";

const footerImages = [
  "/images/celebrity-sourcing/vamika1.jpeg",
  "/images/celebrity-sourcing/janvikapoor1.jpeg",
  "/images/celebrity-sourcing/vamika2.jpeg",
  "/images/celebrity-sourcing/janvikapoor2.jpeg",
  "/images/celebrity-sourcing/janvikapoor3.jpeg",
];

const studioLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
  { name: "Work", href: "#portfolio" },
  { name: "About", href: "#about" },
];

const serviceLinks = [
  { name: "Research & Strategy", href: "#services" },
  { name: "Brand Identity", href: "#services" },
  { name: "Creative Direction", href: "#services" },
  { name: "Digital Experiences", href: "#services" },
  { name: "Social Media", href: "#services" },
  { name: "PR & Communications", href: "#services" },
  { name: "Celebrity Sourcing", href: "#celebrity-sourcing" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/cultreboat/?hl=en",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
];

function Footer() {
  return (
    <footer className="overflow-hidden bg-primary-2 px-5 pt-16 text-primary-1 sm:px-10 lg:px-16 lg:pt-20">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4 lg:gap-16">
          <div>
            <h3 className="mb-7 font-heading text-xl font-semibold sm:text-2xl">
              Studio
            </h3>

            <ul className="flex flex-col items-start gap-4">
              {studioLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-body text-base leading-relaxed transition-opacity duration-300 hover:opacity-60 sm:text-lg"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-7 font-heading text-xl font-semibold sm:text-2xl">
              Services
            </h3>

            <ul className="flex flex-col items-start gap-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-body text-base leading-relaxed transition-opacity duration-300 hover:opacity-60 sm:text-lg"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-7 font-heading text-xl font-semibold sm:text-2xl">
              Our Spot
            </h3>

            <p className="max-w-xs font-body text-base leading-8 sm:text-lg">
              Good ideas can start anywhere.
              <br />
              Let's make something happen.
            </p>

            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 font-body text-base transition-opacity hover:opacity-60 sm:text-lg"
            >
              Get in touch
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          <div>
            <h3 className="mb-7 font-heading text-xl font-semibold sm:text-2xl">
              Follow
            </h3>

            <ul className="flex flex-col items-start gap-4">
              {socialLinks.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 font-body text-base transition-opacity duration-300 hover:opacity-60 sm:text-lg"
                  >
                    {name}
                    <ArrowUpRight
                      size={15}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/25 transition-all duration-300 hover:bg-primary-1 hover:text-primary-2"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 sm:mt-32">
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-body text-base font-medium sm:text-lg">
                Independent thinking. Intentional creating.
              </p>

              <p className="mt-2 max-w-md font-body text-sm leading-relaxed opacity-75 sm:text-base">
                Good stories bring people together. We make them worth
                remembering.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex w-fit items-center gap-3 font-body text-sm font-medium"
            >
              Back to top
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/30 transition-all duration-300 group-hover:bg-primary-1 group-hover:text-primary-2">
                <ArrowUp size={17} />
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {footerImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="h-[220px] overflow-hidden rounded-2xl bg-black/10 sm:h-[260px] lg:h-[280px]"
              >
                <img
                  src={image}
                  alt={`Cultre Boat visual ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden pt-8 sm:pt-12"
          >
            <h2 className="whitespace-nowrap text-center font-serif text-[clamp(3.5rem,10vw,10rem)] font-black leading-none tracking-[-0.075em] text-primary-1">
              CULTRE BOAT
            </h2>
          </motion.div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-black/20 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-xs sm:text-sm">
            © {new Date().getFullYear()} Cultre Boat. All rights reserved.
          </p>

          <p className="font-body text-xs sm:text-sm">
            Crafted with creativity - Ankita 
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
