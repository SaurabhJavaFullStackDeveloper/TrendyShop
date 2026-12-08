import React from "react";
import Breadcrum from "../Components/Breadcrum";
import Feature from "../Components/Feature";
import Faq from "../Components/Faq";

export default function FeaturePage() {
  return (
    <>
      <Breadcrum
        title="Our Feature"
        description="Trendy Shop offers premium quality, latest trends, affordable prices, wide collections, fast delivery, easy returns, secure payments, and excellent customer support for a safe, stylish, and satisfying shopping experience daily."
      />

      <Feature />
      <Faq />
    </>
  );
}
