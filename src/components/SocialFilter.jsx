function SocialFilter() {
  const categories = [
    "All",
    "Fashion",
    "Accessories",
    "Lifestyle",
    "Beauty",
    "Food",
    "Decor/Home",
    "Creators",
  ];

  return (
    <section className="w-full bg-primary-1 px-5 py-8 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-[1520px]">
        <div className="scrollbar-hide overflow-x-auto">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-5">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`shrink-0 rounded-full border px-5 py-3 font-body text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-300 sm:px-6 sm:text-xs lg:px-8 lg:py-3.5 lg:text-sm ${
                  index === 0
                    ? "border-white bg-white text-primary-1"
                    : "border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SocialFilter;
