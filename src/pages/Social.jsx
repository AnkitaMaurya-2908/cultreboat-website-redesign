import SocialCard from "../components/SocialCard";
import { FaInstagram } from "react-icons/fa6";
import Button from "../ui/Button";
import SocialHero from "../components/SocialHero";
function Social() {
  const socialCards = [
    {
      id: 1,
      handle: "@amayrajewellery",
      description:
        "Discover the creative world of Amayra Jewellery, where elegance meets timeless design.",
      url: "https://www.instagram.com/amayrajewellery/",
      topImage: "/images/social-page/amayrajewellery/img1.png",
      images: [
        "/images/social-page/amayrajewellery/img2.png",
        "/images/social-page/amayrajewellery/img3.png",
        "/images/social-page/amayrajewellery/img4.png",
        "/images/social-page/amayrajewellery/img5.png",
      ],
    },
    {
      id: 2,
      handle: "@kalista.official",
      description:
        "Explore the brand story, creative campaigns and visual identity of Kalista.",
      url: "https://www.instagram.com/kalista.official/",
      topImage: "/images/social-page/kalistaofficial/img1.png",
      images: [
        "/images/social-page/kalistaofficial/img2.png",
        "/images/social-page/kalistaofficial/img3.png",
        "/images/social-page/kalistaofficial/img4.png",
        "/images/social-page/kalistaofficial/img5.png",
      ],
    },
    {
      id: 3,
      handle: "@kritikadawarofficial",
      category: "Creators",
      description:
        "Explore creative storytelling, personal style and engaging lifestyle content.",
      url: "https://www.instagram.com/kritikadawarofficial/",
      topImage: "/images/social-page/kritikadawarofficial/img1.png",
      images: [
        "/images/social-page/kritikadawarofficial/img2.png",
        "/images/social-page/kritikadawarofficial/img3.png",
        "/images/social-page/kritikadawarofficial/img4.png",
        "/images/social-page/kritikadawarofficial/img5.png",
      ],
    },
  ];

  return (
    <>
      <SocialHero />
      <section className="min-h-screen bg-primary-1 px-5 py-32 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1520px] flex-col gap-16 lg:gap-24">
          {socialCards.map((card, index) => (
            <div
              key={card.id}
              className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-16 ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full lg:w-1/2">
                <SocialCard
                  topImage={card.topImage}
                  images={card.images}
                  url={card.url}
                />
              </div>

              <div className="flex w-full flex-col items-start justify-center lg:w-1/2">
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 transition-all duration-300 hover:border-primary-2"
                >
                  <FaInstagram size={23} className="text-primary-2" />

                  <span className="font-heading text-xl font-semibold tracking-wide text-white transition-colors group-hover:text-primary-2 sm:text-2xl">
                    {card.handle}
                  </span>
                </a>

                <span className="mt-8 font-body text-xs font-semibold uppercase tracking-[0.25em] text-primary-2">
                  Our Social Presence
                </span>

                <p className="mt-4 max-w-xl font-body text-base leading-[1.9] text-light-grey sm:text-lg mb-8">
                  {card.description}
                </p>

                <Button text="Explore Instagram" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Social;
