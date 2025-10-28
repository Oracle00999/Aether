import React, { useState } from "react";

const Newsletter = ({ className = "", onSubscribe }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Call parent handler if provided
      onSubscribe?.(email);

      // Success state
      setIsSubmitted(true);
      setEmail("");

      // Analytics tracking
      console.log("Newsletter subscription:", email);

      // Reset success state after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  };

  return (
    <section
      className={`
        py-20 px-6 md:px-12 
        bg-gradient-to-br from-gray-900 to-black
        text-white
        relative
        overflow-hidden
        ${className}
      `}
      aria-labelledby="newsletter-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full"></div>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Success Message */}
        {isSubmitted && (
          <div
            className="
            bg-green-500 
            text-white 
            px-6 py-4 
            rounded-2xl 
            mb-8 
            animate-fade-in
            shadow-lg
            max-w-md
            mx-auto
          "
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-xl">🎉</span>
              <div>
                <div className="font-semibold">Welcome to AETHER!</div>
                <div className="text-sm opacity-90">
                  Check your email for a welcome message.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            Stay Connected
          </span>
          <h2
            id="newsletter-heading"
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Join the Movement
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Be the first to know about new drops, sustainable tips, exclusive
            offers, and behind-the-scenes stories from our ethical production
            journey.
          </p>
        </div>

        {/* Subscription Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
        >
          <div className="flex-grow relative">
            <input
              type="email"
              value={email}
              onChange={handleInputChange}
              placeholder="Your email address"
              className="
                w-full
                px-6 py-4 
                rounded-full 
                text-gray-900 
                focus:outline-none 
                focus:ring-4 
                focus:ring-white 
                focus:ring-opacity-30
                bg-white
                placeholder-gray-500
                transition-all 
                duration-300
                shadow-lg
                hover:shadow-xl
                focus:shadow-2xl
                pr-32
                sm:pr-6
              "
              required
              disabled={isSubmitting}
              aria-label="Email address for newsletter subscription"
            />
            {/* Mobile Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="
                sm:hidden
                absolute 
                right-2 
                top-1/2 
                -translate-y-1/2
                bg-black 
                text-white 
                px-4 
                py-2 
                rounded-full 
                font-medium 
                hover:bg-gray-800 
                active:bg-gray-700
                transition-all 
                duration-300
                transform
                hover:scale-105
                active:scale-95
                focus:outline-none 
                focus:ring-2 
                focus:ring-white
                disabled:opacity-50
                disabled:cursor-not-allowed
                whitespace-nowrap
                text-sm
              "
              aria-label={
                isSubmitting ? "Subscribing..." : "Subscribe to newsletter"
              }
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Subscribing...</span>
                </div>
              ) : (
                "Subscribe"
              )}
            </button>
          </div>

          {/* Desktop Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="
              hidden
              sm:flex
              items-center
              justify-center
              bg-white 
              text-black 
              px-8 
              py-4 
              rounded-full 
              font-semibold 
              hover:bg-gray-100 
              active:bg-gray-200
              transition-all 
              duration-300
              transform
              hover:scale-105
              active:scale-95
              focus:outline-none 
              focus:ring-4 
              focus:ring-white 
              focus:ring-opacity-30
              shadow-lg
              hover:shadow-xl
              disabled:opacity-50
              disabled:cursor-not-allowed
              whitespace-nowrap
              min-w-[140px]
            "
            aria-label={
              isSubmitting ? "Subscribing..." : "Subscribe to newsletter"
            }
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>Subscribing...</span>
              </div>
            ) : (
              "Subscribe"
            )}
          </button>
        </form>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-white">No Spam</div>
            <div className="text-sm text-gray-400">Ever</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Exclusive</div>
            <div className="text-sm text-gray-400">Content</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Easy</div>
            <div className="text-sm text-gray-400">Unsubscribe</div>
          </div>
        </div>

        {/* Privacy Notice */}
        <p className="text-sm text-gray-500 mt-8 max-w-md mx-auto leading-relaxed">
          We respect your privacy. Unsubscribe at any time.
          <br />
          By subscribing, you agree to our{" "}
          <button
            className="underline hover:text-gray-300 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              console.log("Privacy policy clicked");
            }}
          >
            Privacy Policy
          </button>
          .
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
