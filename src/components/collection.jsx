import React, { useState } from "react";

// Constants for maintainability
const COLLECTIONS = [
  {
    id: 1,
    title: "Summer Essentials",
    description:
      "Lightweight, breathable pieces for warm days. Perfect for beach outings and sunny adventures.",
    cta: "Shop Summer",
    bgColor: "bg-blue-50",
    textColor: "text-blue-900",
    accentColor: "bg-blue-500",
    img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    alt: "Summer fashion collection featuring lightweight fabrics and bright colors",
    items: 24,
    tag: "Seasonal",
  },
  {
    id: 2,
    title: "Eco Capsule",
    description:
      "100% sustainable materials, zero waste production. Our commitment to the planet.",
    cta: "Explore Eco",
    bgColor: "bg-green-50",
    textColor: "text-green-900",
    accentColor: "bg-green-500",
    img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    alt: "Sustainable eco-friendly clothing collection with organic materials",
    items: 18,
    tag: "Sustainable",
  },
];

const CollectionsSection = ({
  className = "",
  onCollectionClick,
  onCtaClick,
}) => {
  const [hoveredCollection, setHoveredCollection] = useState(null);

  const handleCollectionClick = (collection) => {
    onCollectionClick?.(collection);
    console.log(`Collection clicked: ${collection.title}`);
  };

  const handleCtaClick = (collection, event) => {
    event.stopPropagation();
    onCtaClick?.(collection);
    console.log(`CTA clicked: ${collection.cta}`);
  };

  return (
    <section
      className={`
        py-20 px-6 md:px-12 
        bg-gradient-to-b from-gray-50 to-white
        ${className}
      `}
      aria-labelledby="collections-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium mb-4">
            Curated Selections
          </span>
          <h2
            id="collections-heading"
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Curated Collections
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Designed for purpose, built to last. Each collection tells a story
            of quality and intention.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {COLLECTIONS.map((collection) => (
            <article
              key={collection.id}
              className={`
                ${collection.bgColor}
                rounded-3xl 
                overflow-hidden 
                shadow-lg 
                hover:shadow-2xl 
                transition-all 
                duration-500 
                transform 
                hover:-translate-y-2
                group
                cursor-pointer
              `}
              onMouseEnter={() => setHoveredCollection(collection.id)}
              onMouseLeave={() => setHoveredCollection(null)}
              onClick={() => handleCollectionClick(collection)}
            >
              <div className="md:flex h-full">
                {/* Image Section */}
                <div className="md:w-1/2 h-72 md:h-auto relative overflow-hidden">
                  <img
                    src={collection.img}
                    alt={collection.alt}
                    width={600}
                    height={400}
                    className="
                      w-full 
                      h-full 
                      object-cover 
                      transition-transform 
                      duration-700 
                      group-hover:scale-110
                    "
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Image Overlay */}
                  <div
                    className="
                    absolute 
                    inset-0 
                    bg-gradient-to-t 
                    from-black/10 
                    via-transparent 
                    to-transparent 
                    opacity-0 
                    group-hover:opacity-100 
                    transition-opacity 
                    duration-300
                  "
                  />

                  {/* Collection Tag */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`
                      px-3 py-1 
                      ${collection.accentColor} 
                      text-white 
                      rounded-full 
                      text-xs 
                      font-medium 
                      shadow-lg
                    `}
                    >
                      {collection.tag}
                    </span>
                  </div>

                  {/* Items Count */}
                  <div className="absolute top-4 right-4">
                    <span
                      className="
                      px-3 py-1 
                      bg-white/90 
                      text-gray-700 
                      rounded-full 
                      text-xs 
                      font-medium 
                      backdrop-blur-sm
                    "
                    >
                      {collection.items} items
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10 md:w-1/2 flex flex-col justify-center">
                  <div className="space-y-4">
                    {/* Title */}
                    <h3
                      className={`
                      text-2xl md:text-3xl 
                      font-bold 
                      ${collection.textColor}
                      tracking-tight
                    `}
                    >
                      {collection.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="
                      text-gray-700 
                      leading-relaxed 
                      text-lg
                    "
                    >
                      {collection.description}
                    </p>

                    {/* CTA Button */}
                    <button
                      onClick={(e) => handleCtaClick(collection, e)}
                      className={`
                        inline-flex 
                        items-center 
                        gap-3 
                        font-semibold 
                        ${collection.textColor}
                        transition-all 
                        duration-300 
                        transform 
                        hover:gap-4
                        hover:scale-105
                        group/button
                        w-fit
                        focus:outline-none 
                        focus:ring-2 
                        focus:ring-offset-2 
                        focus:${collection.textColor.replace("text", "ring")}
                        rounded-lg
                        px-1
                        py-2
                      `}
                      aria-label={`Explore ${collection.title} collection`}
                    >
                      <span className="relative">
                        {collection.cta}
                        <span
                          className={`
                          absolute 
                          bottom-0 
                          left-0 
                          w-0 
                          h-0.5 
                          ${collection.accentColor.replace("bg", "bg")}
                          transition-all 
                          duration-300 
                          group-hover/button:w-full
                        `}
                        />
                      </span>
                      <span
                        className={`
                        transition-transform 
                        duration-300 
                        group-hover/button:translate-x-1
                        text-xl
                      `}
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Collections CTA */}
        <div className="text-center mt-16">
          <button
            className="
            border 
            border-gray-300 
            px-8 
            py-4 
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
            focus:ring-2 
            focus:ring-gray-200 
            focus:ring-opacity-50
            shadow-sm
            hover:shadow-md
            text-lg
          "
            aria-label="View all collections"
          >
            View All Collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
