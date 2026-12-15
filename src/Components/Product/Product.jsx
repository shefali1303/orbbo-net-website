import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Product.css";
// import image from "../../assets/powder.avif";
import mimosa from "../../assets/mimosa.png";

const product = {
  id: 1,
  name: "Bark Powder",
  brand: "Orbbo",
  image: mimosa,
  description: "Bark Powder available in five pack sizes.",
  variants: [
    {
      id: "variant-50g",
      size: "50g",
      price: 49,
    },
    {
      id: "variant-100g",
      size: "100g",
      price: 79,
    },
    {
      id: "variant-250g",
      size: "250g",
      price: 139,
    },
    {
      id: "variant-1lb",
      size: "1 lb",
      price: 199,
    },
    {
      id: "variant-2-2lbs",
      size: "2.2 lbs",
      price: 299,
    },
  ],
};

const ProductPage = () => {
  const navigate = useNavigate();

  const [selectedVariant, setSelectedVariant] =
    useState(product.variants[0]);

  // Buy Now functionality
  const handleBuyNow = () => {
    const cartItems = [
      {
        id: selectedVariant.id,
        productId: product.id,
        name: product.name,
        brand: product.brand,
        variant: selectedVariant.size,
        price: selectedVariant.price,
        quantity: 1,
        image: product.image,
      },
    ];

    // Store selected product details
    sessionStorage.setItem(
      "checkoutItems",
      JSON.stringify(cartItems)
    );

    // Navigate to Checkout
    navigate("/checkout", {
      state: { cartItems },
    });
  };

  return (
    <main className="product-page">
      {/* Left Side - Product Image */}
      <div className="pdp-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      {/* Right Side - Product Details */}
      <div className="pdp-details">
        <span className="pdp-brand">
          {product.brand}
        </span>

        <h1>{product.name}</h1>

        {/* Dynamic Product Price */}
        <div className="pdp-price">
          ${selectedVariant.price.toFixed(2)} USD
        </div>

        {/* Variant Selection */}
        <div className="pdp-variants">
          <label>
            Size: {selectedVariant.size}
          </label>

          <div className="variant-buttons">
            {product.variants.map((variant) => (
              <button
                type="button"
                key={variant.id}
                aria-pressed={
                  selectedVariant.id === variant.id
                }
                className={`variant-button ${
                  selectedVariant.id === variant.id
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedVariant(variant)
                }
              >
                {variant.size}
              </button>
            ))}
            <p style={{padding:"10px"}}>✅Express Shipping | High Quality | Trusted by 4k+ Customers</p>
          </div>
          
        </div>
        
        {/* Buy Now Button */}
        <button
          type="button"
          className="buy-now-button"
          onClick={handleBuyNow}
        >
          Buy now
        </button>
      </div>
    </main>
  );
};

export default ProductPage;