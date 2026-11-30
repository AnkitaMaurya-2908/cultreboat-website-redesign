import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Button from "../ui/Button";

const faqs = [
  {
    question: "What services does Cultre Boat offer?",
    answer:
      "We offer a range of creative services including brand strategy, creative direction, digital experiences, social media, PR, celebrity sourcing and campaign production.",
  },
  {
    question: "How can we collaborate with Cultre Boat?",
    answer:
      "Simply get in touch with us through our contact section. Share your ideas, goals and requirements, and our team will connect with you to explore how we can work together.",
  },
  {
    question: "Do you work with brands across different industries?",
    answer:
      "Yes! We collaborate with brands across different industries, creating tailored strategies and creative experiences that align with each brand’s identity and audience.",
  },
  {
    question: "Can you help with celebrity collaborations?",
    answer:
      "Absolutely. We help brands connect with relevant celebrities and influencers for endorsements, brand campaigns, appearances and meaningful collaborations.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Every project is different. Timelines depend on the scope, creative requirements and deliverables. We define the timeline together before getting started.",
  },
  {
    question: "How do we get started?",
    answer:
      "Start by reaching out through our contact page. Tell us a little about your brand and what you have in mind. We will take it from there.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-primary-1 px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-5 inline-flex rounded-full border border-[#29292F] bg-primary-1 px-5 py-2.5 font-body text-sm text-light-grey">
              FAQs
            </span>

            <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl mb-8">
              Got questions?
              <span className="text-primary-2"> We've got answers.</span>
            </h2>
            <Button text="Let's talk about it" />
          </div>

          <p className="max-w-md font-body text-base leading-relaxed text-light-grey lg:justify-self-end sm:text-lg">
            Everything you need to know about working with us. Still curious?
            We'd love to hear from you.
          </p>
        </div>
        ={" "}
        <div className="border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div key={index} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-7 text-left sm:py-8"
                >
                  <div className="flex items-start gap-5 sm:gap-8">
                    <span
                      className={`pt-1 font-body text-sm transition-colors duration-300 ${
                        isOpen ? "text-primary-2" : "text-light-grey"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <h3
                      className={`font-heading text-lg font-medium transition-colors duration-300 sm:text-xl lg:text-2xl ${
                        isOpen ? "text-primary-2" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-primary-2 bg-primary-2 text-white"
                        : "border-[#35353D] text-white group-hover:border-primary-2"
                    }`}
                  >
                    <Plus size={21} strokeWidth={1.6} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-10 pr-12 sm:pb-9 sm:pl-16 lg:pl-[4.5rem]">
                        <p className="max-w-3xl font-body text-sm leading-7 text-light-grey sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
