import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Button from "../ui/Button";

const clients = [
  { name: "Client One", logo: "/images/clients/img1.png" },
  { name: "Client Two", logo: "/images/clients/img2.png" },
  { name: "Client Three", logo: "/images/clients/img3.png" },
  { name: "Client Four", logo: "/images/clients/img4.png" },
  { name: "Client Five", logo: "/images/clients/img5.png" },
  { name: "Client Six", logo: "/images/clients/img6.png" },
  { name: "Client Seven", logo: "/images/clients/img7.png" },
  { name: "Client Eight", logo: "/images/clients/img8.png" },
  { name: "Client Nine", logo: "/images/clients/img9.png" },
  { name: "Client Ten", logo: "/images/clients/img10.png" },
  { name: "Client Eleven", logo: "/images/clients/img11.png" },
  { name: "Client Twelve", logo: "/images/clients/img12.png" },
  { name: "Client Thirteen", logo: "/images/clients/img13.png" },
  { name: "Client Fourteen", logo: "/images/clients/img14.png" },
];

const firstRow = clients.slice(0, 7);
const secondRow = clients.slice(7, 14);

function LogoSlider({ clients, direction, onSelect }) {
  const duplicatedClients = [...clients, ...clients];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max gap-5"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 35,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {duplicatedClients.map((client, index) => (
          <button
            key={`${client.name}-${index}`}
            type="button"
            onClick={() => onSelect(index % clients.length)}
            className="group relative flex h-[150px] w-[230px] shrink-0 items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-[#111116] transition-all duration-300 hover:border-primary-2 sm:h-[180px] sm:w-[280px]"
          >
            <img
              src={client.logo}
              alt={client.name}
              loading="lazy"
              className="h-full w-full object-fill transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </motion.div>
    </div>
  );
}

function Clients() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isViewerOpen = selectedIndex !== null;
  const selectedClient = isViewerOpen ? clients[selectedIndex] : null;

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? clients.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === clients.length - 1 ? 0 : current + 1,
    );
  };

  const closeViewer = () => setSelectedIndex(null);

  useEffect(() => {
    if (!isViewerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isViewerOpen]);

  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-primary-1 py-24 text-white lg:py-32"
    >
      <div className="mx-auto mb-16 max-w-[1500px] px-5 sm:px-10 lg:mb-20 lg:px-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-8 flex w-fit items-center rounded-full border border-[#29292F] bg-[#111116] px-5 py-2.5">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-light-grey">
                The People We Work With
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-heading text-[clamp(38px,6vw,76px)] font-medium leading-tight tracking-tight mb-8"
            >
              Good Company. <br />
              <span className="text-primary-2"> Great Stories.</span>
            </motion.h2>
          </div>

          <p className="max-w-sm font-body text-base leading-8 text-light-grey sm:text-right">
            We partner with ambitious brands to turn ideas into meaningful
            experiences.
          </p>
        </div>
        <Button text="Be Our Next Story" />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-primary-1 to-transparent blur-md sm:w-24 lg:w-36" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-primary-1 to-transparent blur-md sm:w-24 lg:w-36" />

        <div className="flex flex-col gap-5 px-5 sm:px-10 lg:px-16">
          <LogoSlider
            clients={firstRow}
            direction="left"
            onSelect={(index) => setSelectedIndex(index)}
          />

          <LogoSlider
            clients={secondRow}
            direction="right"
            onSelect={(index) => setSelectedIndex(index + 7)}
          />
        </div>
      </div>

      <AnimatePresence>
        {isViewerOpen && selectedClient && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeViewer}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-[850px] rounded-[32px] border border-white/10 bg-[#111116] p-6 sm:p-12"
            >
              <button
                onClick={closeViewer}
                aria-label="Close image viewer"
                className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-light-grey transition-colors hover:border-primary-2 hover:bg-primary-2 hover:text-white"
              >
                <X size={21} />
              </button>

              <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[420px]">
                <button
                  onClick={showPrevious}
                  aria-label="Previous logo"
                  className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111116] text-white transition-all hover:border-primary-2 hover:bg-primary-2 sm:left-2"
                >
                  <ChevronLeft size={22} />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedClient.logo}
                    src={selectedClient.logo}
                    alt={selectedClient.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="max-h-[250px] max-w-[75%] object-contain sm:max-h-[380px]"
                  />
                </AnimatePresence>

                <button
                  onClick={showNext}
                  aria-label="Next logo"
                  className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111116] text-white transition-all hover:border-primary-2 hover:bg-primary-2 sm:right-2"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Clients;
