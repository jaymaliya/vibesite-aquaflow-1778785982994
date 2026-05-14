"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const products = [
    {
      name: "AquaFlow Original",
      price: "$45.00",
      description: "Our signature double-walled vessel.",
      image: "/product-1.jpeg",
      stars: 5,
      halfStar: false,
    },
    {
      name: "AquaFlow Slim",
      price: "$40.00",
      description: "Perfectly sized for your daily commute.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBispbfbrWTByn3YlpycgMvI93ICZsBgEb1LTNE_HJUJILjjPq8wvvUB84faAbvhJZYperrFnSwKo6XL8WiVDID0SZ8E7fYkzjJhXcnOsn0H3GpWU2IoiJplmFANCumeetqKFH0pGCGbqvxW2k9pJykZaGac4sK5kABPK0MM4tTh2xXwIecBefDwT4D5jBRsTVRMQwAGkNhlD6zjW5t4u98ZI2ZlMp9oulBVidCOx2vQjcGJgNDbzjtwghO2cUZqogeflp0EMW1OsA",
      stars: 5,
      halfStar: false,
    },
    {
      name: "AquaFlow Grand",
      price: "$55.00",
      description: "Maximum capacity for all-day hydration.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx-QT4NpmghNPrrZUPmNJcRortzBJDnHIyVre7gfcn0l4j_Xrx7Ct4osttPjIMjnUn6QmGUi8PqQqdPb2rJ2RK9NugQpWusyHtttEb3qcznftX4vR27go052-5UYOtHVA4qTq6Mv2jEJ3lUkwbeR85lh7GEg-M_5ZPw8hFfR63HnfK0dRsqXh3cck5w4rrBnrLxZcahs2YXrVSM95prBe5jMRoR7bkiCPKF0ZqkAeHuYGHiFgBHsAgCWmdxaMClm5oRcd4ti8WjO8",
      stars: 4,
      halfStar: true,
    },
  ];

  return (
    <div className="bg-[#faf9f6] text-[#1a1c1a] font-[Plus_Jakarta_Sans,sans-serif] antialiased overflow-x-hidden">
      {/* TopNavBar */}
      <header className="bg-[#faf9f6]/80 backdrop-blur-md fixed top-0 w-full z-50 transition-all duration-300">
        <div className="flex justify-between items-center px-5 md:px-16 py-6 w-full max-w-[1280px] mx-auto">
          <div
            className="font-[EB_Garamond,serif] text-[28px] font-medium text-[#715b3e]"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            AquaFlow
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/shop"
              className="text-[#715b3e] border-b-2 border-[#715b3e]/30 pb-1 hover:text-[#8b7355] transition-colors duration-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Shop
            </Link>
            <a
              href="#brand-story"
              className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              About
            </a>
            <a
              href="#brand-story"
              className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Process
            </a>
            <a
              href="#brand-story"
              className="text-[#4d453c] hover:text-[#8b7355] transition-colors duration-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Story
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/checkout">
              <button className="text-[#715b3e] hover:text-[#8b7355] transition-colors duration-300 p-2 hover:opacity-80 active:scale-95">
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
            <Link
              href="/shop"
              className="text-[#715b3e] font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>
            <a
              href="#brand-story"
              className="text-[#4d453c]"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#brand-story"
              className="text-[#4d453c]"
              onClick={() => setMenuOpen(false)}
            >
              Process
            </a>
            <a
              href="#brand-story"
              className="text-[#4d453c]"
              onClick={() => setMenuOpen(false)}
            >
              Story
            </a>
          </div>
        )}
      </header>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="px-5 md:px-16 py-[120px] w-full max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-6 min-h-[819px]">
          <div className="w-full md:w-[40%] flex flex-col justify-center pr-0 md:pr-12">
            <div
              className="inline-block bg-[#e9e8e5] text-[#715b3e] text-[12px] font-semibold tracking-[0.05em] px-4 py-1.5 rounded-full mb-6 w-max"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              New Arrival
            </div>
            <h1
              className="text-[40px] md:text-[64px] font-medium leading-[1.2] md:leading-[1.1] md:tracking-[-0.02em] text-[#8b7355] mb-6"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              Stay hydrated and eco-conscious
            </h1>
            <p
              className="text-[18px] leading-[1.6] text-[#4d453c] mb-10"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Premium hydration designed for the discerning individual. Shaped
              by water, crafted for a sustainable lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <button
                  className="bg-[#8b7355] text-white hover:opacity-90 transition-opacity duration-300 px-8 py-4 rounded-full text-[12px] font-semibold tracking-[0.05em] w-full sm:w-auto text-center"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Shop Collection
                </button>
              </Link>
              <button
                className="bg-transparent border-2 border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355]/5 transition-colors duration-300 px-8 py-4 rounded-full text-[12px] font-semibold tracking-[0.05em] w-full sm:w-auto text-center"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                onClick={() =>
                  document
                    .getElementById("brand-story")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Our Process
              </button>
            </div>
          </div>
          <div className="w-full md:w-[60%] mt-12 md:mt-0 relative h-[614px] md:h-[819px] rounded-[32px] overflow-hidden">
            <img
              alt="Premium reusable water bottle"
              className="w-full h-full object-cover absolute inset-0 rounded-[32px]"
              src="/product-1.jpeg"
            />
          </div>
        </section>

        {/* Trust Strip */}
        <section className="border-y border-[#d1c4b9]/20 py-8 px-5 md:px-16">
          <div
            className="max-w-[1280px] mx-auto flex flex-wrap justify-center items-center gap-4 md:gap-12 text-[#4d453c] text-[12px] font-semibold tracking-[0.05em] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                local_shipping
              </span>{" "}
              Free Delivery
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-[#d1c4b9]"></div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                replay
              </span>{" "}
              Easy Returns
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-[#d1c4b9]"></div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                lock
              </span>{" "}
              Secure Payment
            </div>
          </div>
        </section>

        {/* The Collection */}
        <section className="py-[120px] px-5 md:px-16 w-full max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-[32px] md:text-[40px] font-medium text-[#715b3e] mb-4"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              The Collection
            </h2>
            <p
              className="text-[16px] leading-[1.6] text-[#4d453c] max-w-2xl mx-auto"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Explore our range of consciously crafted vessels, designed to keep
              your water fresh and your style elevated.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <Link href="/product" key={index}>
                <div className="group cursor-pointer">
                  <div className="bg-[#f4f3f1] rounded-[24px] overflow-hidden mb-6 h-[400px] relative">
                    <img
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                      src={product.image}
                    />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3
                      className="text-[18px] leading-[1.6] font-medium text-[#1a1c1a]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {product.name}
                    </h3>
                    <span
                      className="text-[18px] leading-[1.6] text-[#8b7355]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {product.price}
                    </span>
                  </div>
                  <p
                    className="text-[16px] leading-[1.6] text-[#4d453c] mb-3"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {product.description}
                  </p>
                  <div className="flex text-[#8b7355] text-sm">
                    {Array.from({ length: product.stars }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    {product.halfStar && (
                      <span className="material-symbols-outlined">
                        star_half
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Brand Story */}
        <section
          id="brand-story"
          className="bg-[#f4f3f1] py-[120px] px-5 md:px-16"
        >
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[48px] bg-[#faf9f6]">
                <img
                  alt="Water flowing over stones"
                  className="w-full h-full object-cover mix-blend-multiply opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQxZMngSlG_5mORihJ6qaRMBUM0S4IDE5iPLiahPHeq4cavwfcpOukCNjaXkAztfqxUSa6EIT2kUaOIOjTFLTGegd-uCSjBpb7DroaCLkoaA7MXXWI9eqr0dH4dB51NVFJuaElMmbDDr1z0PZ_7rxkI7Q6dAumBpy_eDFA8x0rGoOo9d1GgYDqxntuMNoleWBqqaHVo8XRQYpw493CoSiEuiP3IQZWjrM6opy1fas5MPjIryKbM2rOHN185HuB6729_uAL6P8B9cQ"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-12">
              <div>
                <h2
                  className="text-[32px] md:text-[40px] font-medium text-[#715b3e] mb-6"
                  style={{ fontFamily: "'EB Garamond', serif" }}
                >
                  Designed by Nature
                </h2>
                <p
                  className="text-[18px] leading-[1.6] text-[#4d453c]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  We believe that everyday objects should inspire tranquility.
                  Our bottles are meticulously crafted to reflect the pure,
                  effortless flow of water.
                </p>
              </div>
              <div className="flex flex-col gap-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#faf9f6] flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[#8b7355]">
                      eco
                    </span>
                  </div>
                  <div>
                    <h4
                      className="text-[18px] leading-[1.6] font-medium text-[#1a1c1a] mb-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Sustainable Materials
                    </h4>
                    <p
                      className="text-[16px] leading-[1.6] text-[#4d453c]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Crafted from recycled stainless steel and ocean-bound
                      plastics, ensuring a lighter footprint.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#faf9f6] flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[#8b7355]">
                      water_drop
                    </span>
                  </div>
                  <div>
                    <h4
                      className="text-[18px] leading-[1.6] font-medium text-[#1a1c1a] mb-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Ergonomic Design
                    </h4>
                    <p
                      className="text-[16px] leading-[1.6] text-[#4d453c]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Smooth, flowing lines that feel natural in your hand,
                      inspired by river-smoothed stones.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#faf9f6] flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[#8b7355]">
                      thermostat
                    </span>
                  </div>
                  <div>
                    <h4
                      className="text-[18px] leading-[1.6] font-medium text-[#1a1c1a] mb-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Temperature Control
                    </h4>
                    <p
                      className="text-[16px] leading-[1.6] text-[#4d453c]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Advanced vacuum insulation keeps your water perfectly
                      chilled for up to 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-[120px] px-5 md:px-16 bg-[#faf9f6]">
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="text-[28px] font-medium leading-[1.4] text-[#715b3e] mb-4"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              Join the flow
            </h2>
            <p
              className="text-[16px] leading-[1.6] text-[#4d453c] mb-8"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Subscribe to receive gentle reminders, new arrival previews, and
              stories about sustainable living.
            </p>
            {subscribed ? (
              <p
                className="text-[#8b7355] font-semibold"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Thank you for subscribing! 🌿
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <input
                  className="w-full sm:w-80 bg-[#f4f3f1] border-none border-b-2 border-[#d1c4b9] focus:border-[#cec7a2] focus:ring-0 px-4 py-3 rounded-t-lg text-[16px] text-[#1a1c1a] placeholder:text-[#7f756b] transition-colors"
                  placeholder="Your email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                />
                <button
                  className="bg-[#8b7355] text-white hover:opacity-90 transition-opacity duration-300 px-8 py-3 rounded-full text-[12px] font-semibold tracking-[0.05em] whitespace-nowrap"
                  type="submit"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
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
            <p
              className="text-[16px] leading-[1.6] text-[#4d453c] max-w-xs"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Shaped by water, designed for life. Premium hydration vessels for
              the conscious individual.
            </p>
          </div>
          <div>
            <ul
              className="space-y-3 text-[16px] leading-[1.6]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <li>
                <Link
                  href="/shop"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <a
                  href="#brand-story"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Sustainability
                </a>
              </li>
              <li>
                <a
                  href="#brand-story"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Our Process
                </a>
              </li>
            </ul>
          </div>
          <div>
            <ul
              className="space-y-3 text-[16px] leading-[1.6]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <li>
                <a
                  href="#"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#4d453c] hover:text-[#715b3e] transition-colors duration-200"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full max-w-[1280px] mx-auto pt-8 border-t border-[#d1c4b9]/20 text-center md:text-left">
          <p
            className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            © 2024 AquaFlow. Shaped by water, designed for life.
          </p>
        </div>
      </footer>
    </div>
  );
}