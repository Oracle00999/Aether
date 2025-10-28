import React from "react";

// Constants for maintainability
const HERO_CONTENT = {
  title: {
    part1: "Minimal. Timeless.",
    part2: "Essential.",
    highlight: "Essential.",
  },
  description:
    "Crafted for everyday elegance. Sustainable fabrics, ethical production, designed to last.",
  buttons: {
    primary: {
      text: "Shop Collection",
      ariaLabel: "Browse our collection",
    },
    secondary: {
      text: "Our Story",
      ariaLabel: "Learn about our brand story",
    },
  },
  image: {
    src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800&q=80",
    alt: "Model wearing minimalist outfit in neutral tones, showcasing sustainable fashion",
    width: 600,
    height: 800,
  },
};

const HeroSection = ({ className = "", onShopClick, onStoryClick }) => {
  const handleShopClick = () => {
    onShopClick?.();
    // Add analytics tracking here
    console.log("Shop Collection clicked");
  };

  const handleStoryClick = () => {
    onStoryClick?.();
    // Add analytics tracking here
    console.log("Our Story clicked");
  };

  return (
    <section
      className={`
        pt-32 pb-20 px-6 md:px-12 
        bg-gradient-to-b from-gray-50 to-white
        min-h-screen flex items-center
        ${className}
      `}
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="max-w-2xl mx-auto lg:mx-0">
              <h1
                id="hero-heading"
                className="
                  text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                  font-bold tracking-tight 
                  mb-6 lg:mb-8
                  leading-tight lg:leading-[1.1]
                "
              >
                {HERO_CONTENT.title.part1}{" "}
                <span
                  className="
                  text-gray-900 
                  relative
                  after:content-[''] 
                  after:absolute 
                  after:bottom-2 
                  after:left-0 
                  after:w-full 
                  after:h-3 
                  after:bg-amber-100 
                  after:opacity-70 
                  after:-z-10
                "
                >
                  {HERO_CONTENT.title.highlight}
                </span>
              </h1>

              <p
                className="
                text-lg lg:text-xl 
                text-gray-600 
                mb-8 lg:mb-10 
                max-w-lg lg:max-w-xl
                leading-relaxed
              "
              >
                {HERO_CONTENT.description}
              </p>

              {/* Call-to-Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={handleShopClick}
                  className="
                    bg-gray-900 
                    text-white 
                    px-8 py-4 
                    font-medium 
                    rounded-full 
                    hover:bg-gray-800 
                    active:bg-gray-700
                    transition-all 
                    duration-300 
                    transform 
                    hover:scale-105 
                    active:scale-95
                    focus:outline-none 
                    focus:ring-4 
                    focus:ring-gray-300 
                    focus:ring-opacity-50
                    shadow-lg 
                    hover:shadow-xl
                    min-w-[160px]
                  "
                  aria-label={HERO_CONTENT.buttons.primary.ariaLabel}
                >
                  {HERO_CONTENT.buttons.primary.text}
                </button>

                <button
                  onClick={handleStoryClick}
                  className="
                    border 
                    border-gray-300 
                    px-8 py-4 
                    font-medium 
                    rounded-full 
                    hover:bg-gray-50 
                    hover:border-gray-400
                    active:bg-gray-100
                    transition-all 
                    duration-300 
                    transform 
                    hover:scale-105 
                    active:scale-95
                    focus:outline-none 
                    focus:ring-4 
                    focus:ring-gray-200 
                    focus:ring-opacity-50
                    min-w-[160px]
                  "
                  aria-label={HERO_CONTENT.buttons.secondary.ariaLabel}
                >
                  {HERO_CONTENT.buttons.secondary.text}
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 lg:mt-16 flex flex-wrap justify-center lg:justify-start gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Sustainable Materials
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Ethical Production
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Lifetime Guarantee
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative max-w-md lg:max-w-lg xl:max-w-xl">
              <div
                className="
                w-80 h-96 
                md:w-[400px] md:h-[500px] 
                lg:w-[450px] lg:h-[560px]
                bg-gray-100 
                rounded-2xl 
                overflow-hidden 
                shadow-2xl
                relative
                z-10
              "
              >
                <img
                  src={HERO_CONTENT.image.src}
                  alt={HERO_CONTENT.image.alt}
                  width={HERO_CONTENT.image.width}
                  height={HERO_CONTENT.image.height}
                  className="
                    w-full 
                    h-full 
                    object-cover 
                    transition-transform 
                    duration-700 
                    hover:scale-105
                  "
                  loading="eager"
                  decoding="async"
                />

                {/* Image Overlay Gradient */}
                <div
                  className="
                  absolute 
                  inset-0 
                  bg-gradient-to-t 
                  from-black/10 
                  to-transparent 
                  opacity-0 
                  hover:opacity-100 
                  transition-opacity 
                  duration-300
                "
                />
              </div>

              {/* Decorative Elements */}
              <div
                className="
                absolute 
                -bottom-6 
                -right-6 
                w-64 
                h-64 
                bg-amber-50 
                rounded-full 
                -z-10
                opacity-80
              "
              ></div>

              <div
                className="
                absolute 
                -top-8 
                -left-8 
                w-32 
                h-32 
                bg-blue-50 
                rounded-full 
                -z-10
                opacity-60
              "
              ></div>

              {/* Floating Badge */}
              <div
                className="
                absolute 
                -top-4 
                -left-4 
                bg-white 
                px-4 
                py-2 
                rounded-full 
                shadow-lg 
                z-20
                border border-gray-100
              "
              >
                <span className="text-sm font-medium text-gray-700">
                  Since 2018
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
