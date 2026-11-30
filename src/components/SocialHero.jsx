import SocialFilter from "./SocialFilter";

function SocialHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary-1 px-5 pb-20 pt-36 sm:px-8 sm:pb-28 lg:px-16 lg:pt-44">
        <div className="mx-auto max-w-[1520px]">
          <span className="mb-5 inline-flex rounded-full border border-[#29292F] bg-primary-1 px-5 py-2.5 font-body text-sm text-light-grey">
            Cultre Boat / Our Social World
          </span>

          <h1 className="mt-7 max-w-5xl font-heading text-5xl font-semibold leading-[1.1] text-white sm:text-6xl lg:text-8xl">
            Where Stories
            <span className="block text-primary-2">Meet Creativity.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/20 pt-7 md:flex-row md:items-end">
            <p className="max-w-2xl font-body text-base leading-[1.9] text-light-grey sm:text-lg">
              From fashion and lifestyle to inspiring creators, explore the
              brands and stories we've helped bring to life through thoughtful
              digital experiences.
            </p>

            <span className="shrink-0 font-body text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              Creativity · Connection · Culture
            </span>
          </div>
        </div>
      </section>
      <SocialFilter />
    </>
  );
}

export default SocialHero;
