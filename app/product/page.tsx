"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const productImages = [
  "/product-1.jpeg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBispbfbrWTByn3YlpycgMvI93ICZsBgEb1LTNE_HJUJILjjPq8wvvUB84faAbvhJZYperrFnSwKo6XL8WiVDID0SZ8E7fYkzjJhXcnOsn0H3GpWU2IoiJplmFANCumeetqKFH0pGCGbqvxW2k9pJykZaGac4sK5kABPK0MM4tTh2xXwIecBefDwT4D5jBRsTVRMQwAGkNhlD6zjW5t4u98ZI2ZlMp9oulBVidCOx2vQjcGJgNDbzjtwghO2cUZqogeflp0EMW1OsA",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBx-QT4NpmghNPrrZUPmNJcRortzBJDnHIyVre7gfcn0l4j_Xrx7Ct4osttPjIMjnUn6QmGUi8PqQqdPb2rJ2RK9NugQpWusyHtttEb3qcznftX4vR27go052-5UYOtHVA4qTq6Mv2jEJ3lUkwbeR85lh7GEg-M_5ZPw8hFfR63HnfK0dRsqXh3cck5w4rrBnrLxZcahs2YXrVSM95prBe5jMRoR7bkiCPKF0ZqkAeHuYGHiFgBHsAgCWmdxaMClm5oRcd4ti8WjO8",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBQxZMngSlG_5mORihJ6qaRMBUM0S4IDE5iPLiahPHeq4cavwfcpOukCNjaXkAztfqxUSa6EIT2kUaOIOjTFLTGegd-uCSjBpb7DroaCLkoaA7MXXWI9eqr0dH4dB51NVFJuaElMmbDDr1z0PZ_7rxkI7Q6dAumBpy_eDFA8x0rGoOo9d1GgYDqxntuMNoleWBqqaHVo8XRQYpw493CoSiEuiP3IQZWjrM6opy1fas5MPjIryKbM2rOHN185HuB6729_uAL6P8B9cQ",
];

const reviews = [
  {
    name: "Priya S.",
    rating: 5,
    date: "Nov 2024",
    text: "Absolutely love this bottle! The insulation is incredible — my water stays cold all day. The design is elegant and feels premium.",
  },
  {
    name: "Marcus T.",
    rating: 5,
    date: "Oct 2024",
    text: "Best water bottle I've ever owned. Sustainable, beautiful, and functional. Worth every penny.",
  },
  {
    name: "Anya K.",
    rating: 4,
    date: "Oct 2024",
    text: "Great quality and love the sage green color. Shipping was fast. Docking one star because the lid could be a bit easier to open.",
  },
];

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Sage Green");
  const [quantity, setQuantity] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleBuyNow = () => {
    if (!razorpayLoaded || !window.Razorpay) {
      alert("Payment gateway is loading. Please try again in a moment.");
      return;
    }
    const priceInPaise = 4500 * quantity * 100;
    const rzp = new window.Razorpay({
      key: "rzp_test_",
      amount: priceInPaise,
      currency: "INR",
      name: "AquaFlow",
      description: `AquaFlow Original - ${selectedColor}`,
      image: "/product-1.jpeg",
      handler: function (response: any) {
        alert("Payment successful! Order ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "",
        email: "",
      },
      theme: {
        color: "#8b7355",
      },
    });
    rzp.open();
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const colors = ["Sage Green", "Clay", "Charcoal"];
  const colorMap: Record<string, string> = {
    "Sage Green": "#7a9b7f",
    "Clay": "#c4956a",
    "Charcoal": "#4a4a4a",
  };

  return (
    <div
      className="bg-[#faf9f6] text-[#1a1c1a] antialiased overflow-x-hidden min-h-screen"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Nav */}
      <header className="bg-[#faf9f6]/80 backdrop-blur-md fixed top-0 w-full z-50 transition-all duration-300">
        <div className="flex justify-between items-center px-5 md:px-16 py-6 w-full max-w-[1280px] mx-auto">
          <Link
            href="/"
            className="text-[28px] font-medium text-[#715b3e]"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            AquaFlow
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/shop"
              className="text-[#715b3e] border-b-2 border-[#715b3e]/30 pb-1 hover:text-[#8b7355] transition-colors duration-300"
            >
              Shop
            </Link>
            <a href="#" className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300">
              About
            </a>
            <a href="#" className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300">
              Process
            </a>
            <a href="#" className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300">
              Story
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/checkout">
              <button className="text-[#715b3e] hover:text-[#8b7355] transition-colors duration-300 p-2">
                <span className="material-symbols-outlined">shopping_cart</span>
              </button>
            </Link>
            <button
              className="md:hidden text-[#715b3e] p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="material-symbols-outlined">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#faf9f6] border-t border-[#d1c4b9]/20 px-5 py-4 flex flex-col gap-4">
            <Link href="/" className="text-[#4d453c]" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/shop" className="text-[#715b3e] font-medium" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>
          </div>
        )}
      </header>

      <main className="pt-28 pb-[120px] px-5 md:px-16 max-w-[1280px] mx-auto">
        {/* Breadcrumb */}
        <div
          className="flex items-center gap-2 mb-10 text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]"
        >
          <Link href="/" className="hover:text-[#715b3e] transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <Link href="/shop" className="hover:text-[#715b3e] transition-colors">
            Shop
          </Link>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <span className="text-[#715b3e]">AquaFlow Original</span>
        </div>

        {/* Product Detail */}
        <div className="flex flex-col lg:flex-row gap-12 mb-24">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <div className="bg-[#f4f3f1] rounded-[24px] overflow-hidden mb-4 aspect-square">
              <img
                alt="AquaFlow Original"
                className="w-full h-full object-cover mix-blend-multiply"
                src={productImages[selectedImage]}
              />
            </div>
            <div className="flex gap-3">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === index
                      ? "border-[#8b7355]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    src={img}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="inline-block bg-[#e9e8e5] text-[#715b3e] text-[12px] font-semibold tracking-[0.05em] px-4 py-1.5 rounded-full mb-4 w-max">
              Best Seller
            </div>
            <h1
              className="text-[32px] md:text-[40px] font-medium text-[#8b7355] mb-4 leading-[1.2]"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              AquaFlow Original
            </h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex text-[#8b7355]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1", fontSize: "20px" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="text-[16px] text-[#4d453c]">
                4.9 (128 reviews)
              </span>
            </div>
            <div
              className="text-[32px] font-medium text-[#715b3e] mb-6"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              ₹1,499
            </div>
            <p className="text-[16px] leading-[1.6] text-[#4d453c] mb-8">
              Our signature double-walled vessel, crafted from premium recycled
              stainless steel. Features advanced vacuum insulation to keep your
              water perfectly chilled for up to 24 hours. Available in three
              nature-inspired colorways.
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <p className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c] uppercase mb-3">
                Color — <span className="text-[#715b3e]">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === color
                        ? "border-[#8b7355] scale-110"
                        : "border-transparent hover:border-[#d1c4b9]"
                    }`}
                    style={{ backgroundColor: colorMap[color] }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c] uppercase mb-3">
                Quantity
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-[#f4f3f1] flex items-center justify-center hover:bg-[#e9e8e5] transition-colors text-[#715b3e]"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    remove
                  </span>
                </button>
                <span className="text-[18px] font-medium text-[#1a1c1a] w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full bg-[#f4f3f1] flex items-center justify-center hover:bg-[#e9e8e5] transition-colors text-[#715b3e]"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    add
                  </span>
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full text-[12px] font-semibold tracking-[0.05em] border-2 transition-all duration-300 ${
                  addedToCart
                    ? "bg-[#7a9b7f] border-[#7a9b7f] text-white"
                    : "bg-transparent border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355]/5"
                }`}
              >
                {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-[#8b7355] text-white hover:opacity-90 transition-opacity duration-300 py-4 rounded-full text-[12px] font-semibold tracking-[0.05em]"
              >
                Buy Now
              </button>
            </div>

            {/* Features */}
            <div className="bg-[#f4f3f1] rounded-[24px] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8b7355]">
                  thermostat
                </span>
                <span className="text-[16px] text-[#4d453c]">
                  24hr cold / 12hr hot insulation
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8b7355]">
                  eco
                </span>
                <span className="text-[16px] text-[#4d453c]">
                  Made from recycled stainless steel
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8b7355]">
                  water_drop
                </span>
                <span className="text-[16px] text-[#4d453c]">
                  500ml capacity — leak-proof lid
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8b7355]">
                  local_shipping
                </span>
                <span className="text-[16px] text-[#4d453c]">
                  Free shipping on all orders
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="border-t border-[#d1c4b9]/30 pt-16">
          <h2
            className="text-[32px] md:text-[40px] font-medium text-[#715b3e] mb-10"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-[#f4f3f1] rounded-[24px] p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#8b7355] flex items-center justify-center text-white text-[14px] font-semibold">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-[16px] font-medium text-[#1a1c1a]">
                      {review.name}
                    </p>
                    <p className="text-[12px] text-[#4d453c]">{review.date}</p>
                  </div>
                </div>
                <div className="flex text-[#8b7355] mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1", fontSize: "16px" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-[16px] leading-[1.6] text-[#4d453c]">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f4f3f1] py-16 px-5 md:px-16 border-t border-[#d1c4b9]/20">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div
              className="text-[28px] font-medium text-[#715b3e] mb-4"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              AquaFlow
            </div>
            <p className="text-[16px] leading-[1.6] text-[#4d453c] max-w-xs">
              Shaped by water, designed for life. Premium hydration vessels for
              the conscious individual.
            </p>
          </div>
          <div>
            <ul className="space-y-3 text-[16px] leading-[1.6]">
              <li>
                <Link
                  href="/shop"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <a href="#" className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200">
                  Our Process
                </a>
              </li>
            </ul>
          </div>
          <div>
            <ul className="space-y-3 text-[16px] leading-[1.6]">
              <li>
                <a href="#" className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full max-w-[1280px] mx-auto pt-8 border-t border-[#d1c4b9]/20 text-center md:text-left">
          <p className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]">
            © 2024 AquaFlow. Shaped by water, designed for life.
          </p>
        </div>
      </footer>
    </div>
  );
}