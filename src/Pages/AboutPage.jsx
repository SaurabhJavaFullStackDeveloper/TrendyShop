import React from "react";
import Breadcrum from "../Components/Breadcrum";
import About from "../Components/About";
import Feature from "../Components/Feature";
import Testimonial from "../Components/Testimonial";
import Faq from "../Components/Faq";

export default function AboutPage() {
  return (
    <>
      <Breadcrum
        title={"About Us"}
        description={
          "Discover Heritage Ally, where timeless style meets quality and trust. Explore our carefully curated collection of products, bringing elegance, value, and a delightful shopping experience to your everyday life."
        }
      />
      <About />
      <Feature />
      <Testimonial />
      <Faq />
    </>
  );
}
