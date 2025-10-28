import React, { useState } from "react";

// Constants for maintainability
const PRODUCTS = [
  {
    id: 1,
    name: "Organic Cotton Tee",
    price: 45,
    originalPrice: 55,
    currency: "$",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Organic cotton t-shirt in white, minimalist design",
    category: "Tops",
    isNew: true,
    isSustainable: true,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: 2,
    name: "Linen Overshirt",
    price: 89,
    currency: "$",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Beige linen overshirt, relaxed fit",
    category: "Outerwear",
    isSustainable: true,
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: 3,
    name: "Recycled Denim",
    price: 120,
    originalPrice: 140,
    currency: "$",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Sustainable recycled denim jeans in classic blue wash",
    category: "Bottoms",
    isOnSale: true,
    isSustainable: true,
    rating: 4.9,
    reviewCount: 203,
  },
  {
    id: 4,
    name: "Wool Blend Coat",
    price: 195,
    currency: "$",
    img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Premium wool blend coat in camel color",
    category: "Outerwear",
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 156,
  },
];

// Alternative working denim images you can use:
const DENIM_ALTERNATIVES = [
  "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80", // Denim on model
  "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80", // Blue jeans
  "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80", // Denim close-up
  "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80", // Denim texture
  "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80", // Denim on hanger
];

const FeaturedProducts = ({
  className = "",
  onProductClick,
  onAddToCart,
  onViewAllProducts,
}) => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const handleProductClick = (product) => {
    onProductClick?.(product);
    console.log(`Product clicked: ${product.name}`);
  };

  const handleAddToCart = (product, event) => {
    event.stopPropagation();
    onAddToCart?.(product);
    console.log(`Added to cart: ${product.name}`);
  };

  const handleViewAllProducts = () => {
    onViewAllProducts?.();
    console.log("View All Products clicked");
  };

  const formatPrice = (price) => {
    return `$${price}`;
  };

  const calculateDiscount = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <section
      className={`
        py-20 px-6 md:px-12 
        bg-gradient-to-b from-white to-gray-50
        ${className}
      `}
      aria-labelledby="featured-products-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Sustainable Collection
          </span>
          <h2
            id="featured-products-heading"
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Featured Pieces
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Curated essentials for a conscious wardrobe. Ethically made with
            sustainable materials.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image Container */}
              <div
                className="
                  relative 
                  bg-gray-100 
                  rounded-2xl 
                  h-80 
                  overflow-hidden 
                  mb-5 
                  transition-all 
                  duration-500 
                  group-hover:scale-[1.02]
                  group-hover:shadow-xl
                  shadow-md
                "
                onClick={() => handleProductClick(product)}
              >
                <img
                  src={product.img}
                  alt={product.alt}
                  width={400}
                  height={500}
                  className="
                    w-full 
                    h-full 
                    object-cover 
                    transition-transform 
                    duration-700 
                    group-hover:scale-105
                  "
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // Fallback image if the main image fails to load
                    e.target.src =
                      "https://images.unsplash.com/photo-1566206091558-7f218b696731?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500&q=80";
                  }}
                />

                {/* Image Overlay */}
                <div
                  className="
                  absolute 
                  inset-0 
                  bg-gradient-to-t 
                  from-black/20 
                  via-transparent 
                  to-transparent 
                  opacity-0 
                  group-hover:opacity-100 
                  transition-opacity 
                  duration-300
                "
                />

                {/* Product Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1 bg-white text-gray-900 rounded-full text-xs font-medium shadow-sm">
                      New
                    </span>
                  )}
                  {product.isOnSale && (
                    <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-medium shadow-sm">
                      Sale
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-medium shadow-sm">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Sustainable Badge */}
                {product.isSustainable && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-medium shadow-sm">
                      ♻️ Sustainable
                    </span>
                  </div>
                )}

                {/* Discount Badge */}
                {product.originalPrice && (
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-gray-900 text-white rounded-full text-xs font-medium">
                      -{calculateDiscount(product.price, product.originalPrice)}
                      %
                    </span>
                  </div>
                )}

                {/* Add to Cart Button */}
                <button
                  onClick={(e) => handleAddToCart(product, e)}
                  className={`
                    absolute 
                    bottom-4 
                    right-4 
                    bg-white 
                    text-gray-900 
                    px-4 
                    py-2 
                    rounded-full 
                    font-medium 
                    text-sm
                    shadow-lg
                    transition-all 
                    duration-300 
                    transform
                    hover:scale-105
                    hover:bg-gray-900
                    hover:text-white
                    focus:outline-none 
                    focus:ring-2 
                    focus:ring-white 
                    focus:ring-opacity-50
                    ${
                      hoveredProduct === product.id
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }
                  `}
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add to Cart
                </button>
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(product.rating)
                            ? "text-amber-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({product.reviewCount})
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button
            onClick={handleViewAllProducts}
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
            aria-label="View all products in our collection"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
