import React from "react";

// Constants for maintainability
const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Finally, a brand that balances style and sustainability without compromise. The quality is exceptional and the fit is perfect every time.",
    author: "Maya R.",
    role: "Customer since 2022",
    rating: 5,
    location: "Portland, OR",
    avatar: "👩‍💼",
  },
  {
    id: 2,
    quote:
      "These pieces have become the foundation of my everyday wardrobe. Timeless, comfortable, and they just get better with each wear.",
    author: "James L.",
    role: "Verified Buyer",
    rating: 5,
    location: "Austin, TX",
    avatar: "👨‍💻",
  },
  {
    id: 3,
    quote:
      "I've never been more confident in my purchases. The ethical production and sustainable materials make me feel good about what I wear.",
    author: "Sarah K.",
    role: "Eco Advocate",
    rating: 5,
    location: "Seattle, WA",
    avatar: "👩‍🎨",
  },
  {
    id: 4,
    quote:
      "The attention to detail is remarkable. From packaging to product, AETHER exceeds expectations at every touchpoint.",
    author: "Alex T.",
    role: "Designer",
    rating: 5,
    location: "Brooklyn, NY",
    avatar: "🧑‍🎨",
  },
];

const Testimonials = ({ className = "", onTestimonialClick }) => {
  const handleTestimonialClick = (testimonial) => {
    onTestimonialClick?.(testimonial);
    console.log(`Testimonial clicked: ${testimonial.author}`);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={`text-lg ${i < rating ? "text-amber-400" : "text-gray-300"}`}
      >
        ★
      </span>
    ));
  };

  return (
    <section
      className={`
        py-20 px-6 md:px-12 
        bg-gradient-to-b from-white to-gray-50
        ${className}
      `}
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Customer Stories
          </span>
          <h2
            id="testimonials-heading"
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Worn & Loved
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join thousands of conscious consumers who choose quality over
            quantity and style with purpose.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="
                bg-white 
                rounded-2xl 
                p-8 
                shadow-lg 
                hover:shadow-xl 
                transition-all 
                duration-300 
                transform 
                hover:-translate-y-1
                border border-gray-100
                cursor-pointer
              "
              onClick={() => handleTestimonialClick(testimonial)}
            >
              {/* Rating Stars */}
              <div className="flex justify-center mb-6">
                <div className="flex gap-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-center mb-8">
                <p
                  className="
                  text-lg lg:text-xl 
                  text-gray-700 
                  leading-relaxed 
                  italic
                  relative
                "
                >
                  "{testimonial.quote}"
                </p>
              </blockquote>

              {/* Author Info */}
              <footer className="text-center">
                <div className="flex items-center justify-center gap-4 mb-3">
                  <div
                    className="
                    w-12 
                    h-12 
                    bg-gray-100 
                    rounded-full 
                    flex 
                    items-center 
                    justify-center 
                    text-xl
                    shadow-inner
                  "
                  >
                    {testimonial.avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                {testimonial.location && (
                  <div className="text-sm text-gray-400">
                    {testimonial.location}
                  </div>
                )}
              </footer>
            </article>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-2xl font-bold text-gray-900">10K+</div>
              <div className="text-sm text-gray-500">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">4.9/5</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-500">Would Recommend</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">5Y</div>
              <div className="text-sm text-gray-500">In Business</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        {/* <div className="text-center mt-12">
          <button
            className="
            border 
            border-gray-300 
            px-8 
            py-3 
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
          "
            aria-label="Read more customer stories"
          >
            Read More Stories
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default Testimonials;
