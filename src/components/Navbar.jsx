import { useState } from "react";
import DropdownCard from "./DropdownCard";

import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import { Menu, X, ChevronDown } from "lucide-react";

import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";

import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { scrollY } = useScroll();

  const navRoutes = {
    Home: "/",
    Social: "/social",
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);

    if (latest > 30) {
      setIsMenuOpen(false);
    }
  });

  const navLinks = ["Home", "About Us", "Design", "PR", "Social", "Contact Us"];

  const socialLinks = [
    {
      icon: FaInstagram,
      label: "Instagram",
      url: "https://www.instagram.com/cultreboat/",
    },
    {
      icon: FaFacebookF,
      label: "Facebook",
      url: "https://www.facebook.com/people/Cultre-Boat/pfbid05RyeZVSkA6Ro3UQjr3gM9d8fvzUqQic93jsXKzWm3mwMdfqsfVJdA42ytWLp7Q4Fl/",
    },
    {
      icon: FaLinkedinIn,
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/cultre-boat/posts/?feedView=all",
    },
  ];

  const megaMenuData = {
    Design: [
      {
        title: "Brand Identity",
        image: "/images/design/img1.webp",
      },
      {
        title: "Creative Design",
        image: "/images/design/img2.webp",
      },
      {
        title: "Digital Experience",
        image: "/images/design/img3.webp",
      },
    ],

    PR: [
      {
        title: "Media Relations",
        image: "/images/pr/img1.jpeg",
      },
      {
        title: "Public Relations",
        image: "/images/pr/img2.jpeg",
      },
      {
        title: "Brand Communication",
        image: "/images/pr/img3.jpeg",
      },
    ],

    Social: [
      {
        title: "@amayrajewellery",
        image: "/images/social/img1.webp",
      },
      {
        title: "@kalista.official",
        image: "/images/social/img2.avif",
      },
      {
        title: "@kritikadawarofficial",
        image: "/images/social/img3.avif",
      },
    ],
  };

  const dropdownLinks = ["Design", "PR", "Social"];

  return (
    <>
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            key="dropdown-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setActiveDropdown(null)}
            className="fixed inset-0 z-[40] cursor-default bg-black/40"
            style={{
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          />
        )}
      </AnimatePresence>

      <header className="fixed top-4 left-0 z-50 flex w-full justify-center px-8">
        <motion.nav
          initial={false}
          animate={{
            width: isScrolled ? "84%" : "94%",
            padding: isScrolled ? "0px 28px" : "0px 4px",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          onMouseLeave={() => setActiveDropdown(null)}
          className={`relative mx-auto flex items-center justify-between border bg-primary-1 px-2 sm:px-3 md:px-4 ${
            isScrolled
              ? "h-[80px] max-w-[1520px] rounded-full border-[#29292F]"
              : "h-[100px] max-w-full rounded-none border-transparent"
          }`}
        >
          <div className="shrink-0">
            <Link to="/">
              <img
                src="/logo-1.png"
                alt="Culture Boat"
                className="h-12 w-auto object-contain sm:h-14 md:h-16"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const hasDropdown = dropdownLinks.includes(link);

              return (
                <div
                  key={link}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    if (hasDropdown) {
                      setActiveDropdown(link);
                    } else {
                      setActiveDropdown(null);
                    }
                  }}
                >
                  {navRoutes[link] ? (
                    <NavLink
                      to={navRoutes[link]}
                      end={navRoutes[link] === "/"}
                      onClick={() => setActiveDropdown(null)}
                      className={({ isActive }) =>
                        `flex cursor-pointer items-center gap-1 whitespace-nowrap font-body text-sm lg:text-base xl:text-lg transition-colors duration-300 ${
                          isActive
                            ? "text-primary-2"
                            : "text-light-grey hover:text-white"
                        }`
                      }
                    >
                      {link}

                      {hasDropdown && (
                        <motion.span
                          animate={{
                            rotate: activeDropdown === link ? 180 : 0,
                          }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-center"
                        >
                          <ChevronDown size={16} strokeWidth={1.8} />
                        </motion.span>
                      )}
                    </NavLink>
                  ) : (
                    <span className="flex cursor-pointer items-center gap-1 whitespace-nowrap font-body text-sm text-light-grey transition-colors duration-300 hover:text-white lg:text-base xl:text-lg">
                      {link}

                      {hasDropdown && (
                        <motion.span
                          animate={{
                            rotate: activeDropdown === link ? 180 : 0,
                          }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-center"
                        >
                          <ChevronDown size={16} strokeWidth={1.8} />
                        </motion.span>
                      )}
                    </span>
                  )}
                </div>
              );
            })}

            <div
              className="ml-1 flex items-center gap-3 lg:gap-4"
              onMouseEnter={() => setActiveDropdown(null)}
            >
              {socialLinks.map(({ icon: Icon, label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="cursor-pointer text-light-grey transition-colors duration-300 hover:text-primary-2"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {activeDropdown && (
              <motion.div
                key={activeDropdown}
                initial={{
                  opacity: 0,
                  y: -12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -12,
                }}
                transition={{
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 right-0 top-full hidden pt-[10px] md:block"
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="grid h-[480px] grid-cols-3 gap-3 overflow-hidden rounded-2xl border border-[#29292F] bg-primary-1 !p-4 !mt-4 shadow-2xl">
                  {megaMenuData[activeDropdown].map((item, index) => (
                    <DropdownCard
                      key={`${activeDropdown}-${item.title}`}
                      item={item}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="flex items-center justify-center text-primary-2 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMenuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X size={27} /> : <Menu size={27} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-[#29292F] bg-primary-1 shadow-2xl !p-6 md:hidden"
              >
                <div className="flex flex-col gap-5">
                  {navLinks.map((link) =>
                    navRoutes[link] ? (
                      <NavLink
                        key={link}
                        to={navRoutes[link]}
                        end={navRoutes[link] === "/"}
                        onClick={() => setIsMenuOpen(false)}
                        className={({ isActive }) =>
                          `cursor-pointer font-body text-lg transition-colors duration-300 ${
                            isActive
                              ? "text-primary-2"
                              : "text-light-grey hover:text-primary-2"
                          }`
                        }
                      >
                        {link}
                      </NavLink>
                    ) : (
                      <span
                        key={link}
                        onClick={() => setIsMenuOpen(false)}
                        className="cursor-pointer font-body text-lg text-light-grey transition-colors duration-300 hover:text-primary-2"
                      >
                        {link}
                      </span>
                    ),
                  )}
                </div>

                <div className="!my-6 h-px w-full bg-[#29292F]" />

                <div className="flex items-center gap-6">
                  {socialLinks.map(({ icon: Icon, label, url }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="cursor-pointer text-light-grey transition-colors duration-300 hover:text-primary-2"
                    >
                      <Icon size={22} />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </>
  );
}

export default Navbar;
