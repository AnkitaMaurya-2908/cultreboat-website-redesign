import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Button({
  text = "Get Started",
  onClick,
  className = "",
  type = "button",
}) {
  return (
    <div
      className={`w-fit rounded-tl-[18px] rounded-tr-[70px] rounded-br-[70px] rounded-bl-[18px] border border-[#EE596B] p-[2px] ${className}`}
    >
      <motion.button
        type={type}
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        className="group flex min-w-[300px] items-center justify-between gap-8 rounded-tl-[18px] rounded-tr-[70px] rounded-br-[70px] rounded-bl-[18px] bg-[#111116] py-2 pl-8 pr-2 text-white transition-colors duration-300 hover:bg-[#1A1014] sm:min-w-[340px] sm:pl-10"
      >
        <span className="font-body text-base font-medium tracking-wide sm:text-lg">
          {text}
        </span>

        <motion.span
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 45 }}
          transition={{ duration: 0.3 }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-2 text-white sm:h-14 sm:w-14"
        >
          <ArrowUpRight size={25} strokeWidth={1.8} />
        </motion.span>
      </motion.button>
    </div>
  );
}

export default Button;
