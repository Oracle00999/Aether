import React from "react";
import Navbar from "./navbar";
import HeroSection from "./hero";
import FeaturedProducts from "./features";
import CollectionsSection from "./collection";
import Testimonials from "./testimonials";
import Newsletter from "./newsletter";
import Footer from "./footer";
import "../index.css";
export default function Main() {
  return (
    <>
      <div className="min-h-screen bg-white">
        <Navbar />
        <HeroSection />
        <FeaturedProducts />
        <CollectionsSection />
        <Testimonials />
        <Newsletter />
        <Footer />
      </div>
    </>
  );
}
