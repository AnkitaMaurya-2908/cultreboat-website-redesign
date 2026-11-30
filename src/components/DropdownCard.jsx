import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function DropdownCard({ item, index }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 8,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        delay: index * 0.07,
      }}
      className="group relative h-full overflow-hidden rounded-xl cursor-pointer"
    >
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

      <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white/40">
        <ArrowUpRight
          size={27}
          strokeWidth={1.8}
          className="transition-transform duration-300"
        />
      </div>

      <div className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full border border-white/20 bg-black/30 !px-4 !py-2 backdrop-blur-md">
        <h3 className="font-heading text-base font-semibold text-white sm:text-lg">
          {item.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default DropdownCard;
