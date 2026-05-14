"use client";

import { useState } from "react";
import Link from "next/link";

const allProducts = [
  {
    id: 1,
    name: "AquaFlow Original",
    price: 45,
    priceDisplay: "$45.00",
    description: "Our signature double-walled vessel.",
    image: "/product-1.jpeg",
    stars: 5,
    halfStar: false,
    badge: "Best Seller",
    material: "Stainless Steel",
    volume: "500ml",
    color: "Sage Green",
  },
  {
    id: 2,
    name: "AquaFlow Slim",
    price: 40,
    priceDisplay: "$40.00",
    description: "Perfectly sized for your daily commute.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBispbfbrWTByn3YlpycgMvI93ICZsBgEb1LTNE_HJUJILjjPq8wvvUB84faAbvhJZYperrFnSwKo6XL8WiVDID0SZ8E7fYkzjJhXcnOsn0H3GpWU2IoiJplmFANCumeetqKFH0pGCGbqvxW2k9pJykZaGac4sK5kABPK0MM4tTh2xXwIecBefDwT4D5jBRsTVRMQwAGkNhlD6zjW5t4u98ZI2ZlMp9oulBVidCOx2vQjcGJgNDbzjtwghO2cUZqogeflp0EMW1OsA",
    stars: 5,
    halfStar: false,
    badge: "HOT PICK",
    material: "Stainless Steel",
    volume: "350ml",
    color: "Clay",
  },
  {
    id: 3,
    name: "AquaFlow Grand",
    price: 55,
    priceDisplay: "$55.00",
    description: "Maximum capacity for all-day hydration.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx-QT4NpmghNPrrZUPmNJcRortzBJDnHIyVre7gfcn0l4j_Xrx7Ct4osttPjIMjnUn6QmGUi8PqQqdPb2rJ2RK9NugQpWusyHtttEb3qcznftX4vR27go052-5UYOtHVA4qTq6Mv2jEJ3lUkwbeR85lh7GEg-M_5ZPw8hFfR63HnfK0dRsqXh3cck5w4rrBnrLxZcahs2YXrVSM95prBe5jMRoR7bkiCPKF0ZqkAeHuYGHiFgBHsAgCWmdxaMClm5oRcd4ti8WjO8",
    stars: 4,
    halfStar: true,
    badge: "",
    material: "Recycled Plastic",
    volume: "750ml",
    color: "Charcoal",
  },
  {
    id: 4,
    name: "AquaFlow Sport",
    price: 50,
    priceDisplay: "$50.00",
    description: "Built for active lifestyles and adventure.",
    image: "/product-1.jpeg",
    stars: 5,
    halfStar: false,
    badge: "HOT PICK",
    material: "Stainless Steel",
    volume: "750ml",
    color: "Sage Green",
  },
  {
    id: 5,
    name: "AquaFlow Mini",
    price: 35,
    priceDisplay: "$35.00",
    description: "Compact and lightweight for kids and travel.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBispbfbrWTByn3YlpycgMvI93ICZsBgEb1LTNE_HJUJILjjPq8wvvUB84faAbvhJZYperrFnSwKo6XL8WiVDID0SZ8E7fYkzjJhXcnOsn0H3GpWU2IoiJplmFANCumeetqKFH0pGCGbqvxW2k9pJykZaGac4sK5kABPK0MM4tTh2xXwIecBefDwT4D5jBRsTVRMQwAGkNhlD6zjW5t4u98ZI2ZlMp9oulBVidCOx2vQjcGJgNDbzjtwghO2cUZqogeflp0EMW1OsA",
    stars: 4,
    halfStar: false,
    badge: "Best Seller",
    material: "Recycled Plastic",
    volume: "350ml",
    color: "Clay",
  },
  {
    id: 6,
    name: "AquaFlow Pro",
    price: 65,
    priceDisplay: "$65.00",
    description: "Professional grade insulation for all conditions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx-QT4NpmghNPrrZUPmNJcRortzBJDnHIyVre7gfcn0l4j_Xrx7Ct4osttPjIMjnUn6QmGUi8PqQqdPb2rJ2RK9NugQpWusyHtttEb3qcznftX4vR27go052-5UYOtHVA4qTq6Mv2jEJ3lUkwbeR85lh7GEg-M_5ZPw8hFfR63HnfK0dRsqXh3cck5w4rrBnrLxZcahs2YXrVSM95prBe5jMRoR7bkiCPKF0ZqkAeHuYGHiFgBHsAgCWmdxaMClm5oRcd4ti8WjO8",
    stars: 5,
    halfStar: false,
    badge: "",
    material: "Stainless Steel",
    volume: "500ml",
    color: "Charcoal",
  },
];

export default function ShopPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [filterMaterial, setFilterMaterial] = useState<string[]>([]);
  const [filterVolume, setFilterVolume] = useState<string[]>([]);
  const [filterColor, setFilterColor] = useState<string[]>([]);

  const toggleFilter = (
    arr: string[],
    setArr: (v: string[]) => void,
    value: string
  ) => {
    if (arr.includes(value)) {
      setArr(arr.filter((v) => v !== value));
    } else {
      setArr([...arr, value]);
    }
  };

  let filtered = allProducts.filter((p) => {
    const matOk = filterMaterial.length === 0 || filterMaterial.includes(p.material);
    const volOk = filterVolume.length === 0 || filterVolume.includes(p.volume);
    const colOk = filterColor.length === 0 || filterColor.includes(p.color);
    return matOk && volOk && colOk;
  });

  if (sortBy === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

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
        {/* Page Header */}
        <div className="mb-12">
          <h1
            className="text-[32px] md:text-[40px] font-medium text-[#715b3e] mb-3"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            The Collection
          </h1>
          <p className="text-[16px] text-[#4d453c] leading-[1.6]">
            Consciously crafted vessels for the discerning individual.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-[#f4f3f1] rounded-[24px] p-6 sticky top-28">
              <h2
                className="text-[18px] font-medium text-[#715b3e] mb-6"
                style={{ fontFamily: "'EB Garamond', serif" }}
              >
                Filters
              </h2>

              {/* Material */}
              <div className="mb-6">
                <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c] uppercase mb-3">
                  Material
                </h3>
                {["Stainless Steel", "Recycled Plastic"].map((mat) => (
                  <label
                    key={mat}
                    className="flex items-center gap-3 mb-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#7f756b] text-[#8b7355] focus:ring-[#8b7355]"
                      checked={filterMaterial.includes(mat)}
                      onChange={() =>
                        toggleFilter(filterMaterial, setFilterMaterial, mat)
                      }
                    />
                    <span className="text-[16px] text-[#4d453c]">{mat}</span>
                  </label>
                ))}
              </div>

              {/* Volume */}
              <div className="mb-6">
                <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c] uppercase mb-3">
                  Volume
                </h3>
                {["350ml", "500ml", "750ml"].map((vol) => (
                  <label
                    key={vol}
                    className="flex items-center gap-3 mb-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#7f756b] text-[#8b7355] focus:ring-[#8b7355]"
                      checked={filterVolume.includes(vol)}
                      onChange={() =>
                        toggleFilter(filterVolume, setFilterVolume, vol)
                      }
                    />
                    <span className="text-[16px] text-[#4d453c]">{vol}</span>
                  </label>
                ))}
              </div>

              {/* Color */}
              <div className="mb-2">
                <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c] uppercase mb-3">
                  Color
                </h3>
                {["Sage Green", "Clay", "Charcoal"].map((col) => (
                  <label
                    key={col}
                    className="flex items-center gap-3 mb-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-[#7f756b] text-[#8b7355] focus:ring-[#8b7355]"
                      checked={filterColor.includes(col)}
                      onChange={() =>
                        toggleFilter(filterColor, setFilterColor, col)
                      }
                    />
                    <span className="text-[16px] text-[#4d453c]">{col}</span>
                  </label>
                ))}
              </div>

              {(filterMaterial.length > 0 ||
                filterVolume.length > 0 ||
                filterColor.length > 0) && (
                <button
                  onClick={() => {
                    setFilterMaterial([]);
                    setFilterVolume([]);
                    setFilterColor([]);
                  }}
                  className="mt-4 text-[12px] font-semibold tracking-[0.05em] text-[#8b7355] hover:text-[#715b3e] transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex justify-between items-center mb-8">
              <p className="text-[16px] text-[#4d453c]">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort"
                  className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]"
                >
                  Sort by:
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#f4f3f1] border border-[#d1c4b9] rounded-lg px-3 py-2 text-[16px] text-[#1a1c1a] focus:ring-[#8b7355] focus:border-[#8b7355]"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24 text-[#4d453c]">
                <span className="material-symbols-outlined text-[48px] mb-4 block text-[#d1c4b9]">
                  search_off
                </span>
                <p className="text-[18px]">No products match your filters.</p>
                <button
                  onClick={() => {
                    setFilterMaterial([]);
                    setFilterVolume([]);
                    setFilterColor([]);
                  }}
                  className="mt-4 text-[#8b7355] font-semibold underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <Link href="/product" key={product.id}>
                    <div className="group cursor-pointer">
                      <div className="bg-[#f4f3f1] rounded-[24px] overflow-hidden mb-5 h-[320px] relative">
                        {product.badge && (
                          <div
                            className={`absolute top-4 left-4 z-10 text-[11px] font-semibold tracking-[0.05em] px-3 py-1 rounded-full ${
                              product.badge === "HOT PICK"
                                ? "bg-[#715b3e] text-white"
                                : "bg-[#8b7355] text-white"
                            }`}
                          >
                            {product.badge}
                          </div>
                        )}
                        <img
                          alt={product.name}
                          className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                          src={product.image}
                        />
                      </div>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-[18px] font-medium text-[#1a1c1a] leading-[1.4]">
                          {product.name}
                        </h3>
                        <span className="text-[18px] text-[#8b7355] font-medium whitespace-nowrap ml-2">
                          {product.priceDisplay}
                        </span>
                      </div>
                      <p className="text-[16px] text-[#4d453c] leading-[1.6] mb-3">
                        {product.description}
                      </p>
                      <div className="flex text-[#8b7355] text-sm mb-4">
                        {Array.from({ length: product.stars }).map((_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined"
                            style={{ fontVariationSettings: "'FILL' 1", fontSize: "18px" }}
                          >
                            star
                          </span>
                        ))}
                        {product.halfStar && (
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: "18px" }}
                          >
                            star_half
                          </span>
                        )}
                      </div>
                      <button className="w-full bg-[#8b7355] text-white hover:opacity-90 transition-opacity duration-300 py-3 rounded-full text-[12px] font-semibold tracking-[0.05em]">
                        Add to Cart
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f4f3f1] py-16 px-5 md:px-16 border-t border-[#d1c4b9]/20">
        <div className="w-full max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div
            className="text-[28px] font-medium text-[#715b3e]"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            AquaFlow
          </div>
          <p className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]">
            © 2024 AquaFlow. Shaped by water, designed for life.
          </p>
        </div>
      </footer>
    </div>
  );
}