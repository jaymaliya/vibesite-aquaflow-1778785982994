"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  shippingMethod: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phone?: string;
}

export default function CheckoutPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    shippingMethod: "standard",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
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

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "Please select a state";
    if (!formData.zip.trim()) newErrors.zip = "Zip code is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value, type } = e.target as HTMLInputElement;
    if (type === "radio") {
      setFormData((prev) => ({ ...prev, shippingMethod: value }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  const shippingCost = formData.shippingMethod === "express" ? 99 : 0;
  const subtotal = 1499;
  const total = subtotal + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total * 100, currency: "INR" }),
      });

      if (!razorpayLoaded || !window.Razorpay) {
        alert("Payment gateway is loading. Please try again.");
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: "rzp_test_",
        amount: total * 100,
        currency: "INR",
        name: "AquaFlow",
        description: "AquaFlow Original — Sage Green",
        image: "/product-1.jpeg",
        handler: function (response: any) {
          alert(
            "Payment successful! Payment ID: " + response.razorpay_payment_id
          );
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#8b7355",
        },
      });
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#f4f3f1] border-0 border-b border-[#7f756b] focus:ring-0 focus:border-[#8b7355] transition-colors py-3 px-4 text-[16px] text-[#1a1c1a] placeholder:text-[#7f756b] outline-none";

  return (
    <div
      className="bg-[#faf9f6] text-[#1a1c1a] antialiased min-h-screen"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "16px", lineHeight: "1.6" }}
    >
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#faf9f6]/90 backdrop-blur-md shadow-sm py-4">
        <div className="flex justify-between items-center px-5 md:px-16 max-w-[1280px] mx-auto">
          <Link
            href="/"
            className="text-2xl tracking-tight text-[#715b3e] font-bold"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            AquaFlow
          </Link>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-[#715b3e]">
              shopping_bag
            </span>
          </div>
        </div>
      </header>

      <main className="pt-[100px] pb-[120px] px-5 md:px-16 max-w-[1280px] mx-auto">
        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-16 max-w-xl mx-auto mt-8">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#8b7355] text-white flex items-center justify-center text-[12px] font-semibold tracking-[0.05em] mb-2">
              1
            </div>
            <span className="text-[12px] font-semibold tracking-[0.05em] text-[#715b3e]">
              Shipping
            </span>
          </div>
          <div className="h-[1px] w-16 bg-[#715b3e]/20 mx-4 -mt-6"></div>
          <div className="flex flex-col items-center opacity-50">
            <div className="w-8 h-8 rounded-full bg-[#e3e2e0] text-[#4d453c] flex items-center justify-center text-[12px] font-semibold tracking-[0.05em] mb-2">
              2
            </div>
            <span className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]">
              Payment
            </span>
          </div>
          <div className="h-[1px] w-16 bg-[#e3e2e0] mx-4 -mt-6"></div>
          <div className="flex flex-col items-center opacity-50">
            <div className="w-8 h-8 rounded-full bg-[#e3e2e0] text-[#4d453c] flex items-center justify-center text-[12px] font-semibold tracking-[0.05em] mb-2">
              3
            </div>
            <span className="text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]">
              Review
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column: Form */}
          <div className="w-full lg:w-3/5">
            <h1
              className="text-[32px] md:text-[40px] font-medium text-[#715b3e] mb-8 leading-[1.2]"
              style={{ fontFamily: "'EB Garamond', serif" }}
            >
              Shipping Information
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                    htmlFor="firstName"
                  >
                    First Name
                  </label>
                  <input
                    className={inputClass}
                    id="firstName"
                    placeholder="Enter first name"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && (
                    <p className="text-[#ba1a1a] text-[12px]">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                    htmlFor="lastName"
                  >
                    Last Name
                  </label>
                  <input
                    className={inputClass}
                    id="lastName"
                    placeholder="Enter last name"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && (
                    <p className="text-[#ba1a1a] text-[12px]">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className={inputClass}
                  id="email"
                  placeholder="Enter email address"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-[#ba1a1a] text-[12px]">{errors.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                  htmlFor="address"
                >
                  Street Address
                </label>
                <input
                  className={inputClass}
                  id="address"
                  placeholder="Enter street address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                />
                {errors.address && (
                  <p className="text-[#ba1a1a] text-[12px]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                    htmlFor="city"
                  >
                    City
                  </label>
                  <input
                    className={inputClass}
                    id="city"
                    placeholder="City"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                  />
                  {errors.city && (
                    <p className="text-[#ba1a1a] text-[12px]">{errors.city}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                    htmlFor="state"
                  >
                    State
                  </label>
                  <select
                    className={`${inputClass} appearance-none`}
                    id="state"
                    value={formData.state}
                    onChange={handleChange}
                  >
                    <option value="">Select state</option>
                    <option value="MH">Maharashtra</option>
                    <option value="DL">Delhi</option>
                    <option value="KA">Karnataka</option>
                    <option value="TN">Tamil Nadu</option>
                    <option value="GJ">Gujarat</option>
                    <option value="RJ">Rajasthan</option>
                    <option value="UP">Uttar Pradesh</option>
                    <option value="WB">West Bengal</option>
                  </select>
                  {errors.state && (
                    <p className="text-[#ba1a1a] text-[12px]">
                      {errors.state}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                    htmlFor="zip"
                  >
                    Zip Code
                  </label>
                  <input
                    className={inputClass}
                    id="zip"
                    placeholder="Zip"
                    type="text"
                    value={formData.zip}
                    onChange={handleChange}
                  />
                  {errors.zip && (
                    <p className="text-[#ba1a1a] text-[12px]">{errors.zip}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c1a]"
                  htmlFor="phone"
                >
                  Phone Number
                </label>
                <input
                  className={inputClass}
                  id="phone"
                  placeholder="Enter phone number"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <p className="text-[#ba1a1a] text-[12px]">{errors.phone}</p>
                )}
              </div>

              <h2
                className="text-[28px] font-medium leading-[1.4] text-[#715b3e] mt-12 mb-6"
                style={{ fontFamily: "'EB Garamond', serif" }}
              >
                Shipping Method
              </h2>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-6 border border-[#8b7355]/30 bg-[#f4f3f1] rounded-xl cursor-pointer hover:bg-[#efeeeb] transition-colors">
                  <div className="flex items-center gap-4">
                    <input
                      checked={formData.shippingMethod === "standard"}
                      className="text-[#8b7355] focus:ring-[#8b7355] w-5 h-5 border-[#7f756b]"
                      name="shippingMethod"
                      type="radio"
                      value="standard"
                      onChange={handleChange}
                    />
                    <div>
                      <span className="block text-[18px] leading-[1.6] text-[#1a1c1a]">
                        Standard Shipping
                      </span>
                      <span className="block text-[16px] leading-[1.6] text-[#4d453c]">
                        5-7 business days
                      </span>
                    </div>
                  </div>
                  <span className="text-[18px] leading-[1.6] text-[#1a1c1a] font-medium">
                    Free
                  </span>
                </label>
                <label className="flex items-center justify-between p-6 border border-[#d1c4b9] bg-[#faf9f6] rounded-xl cursor-pointer hover:bg-[#efeeeb] transition-colors">
                  <div className="flex items-center gap-4">
                    <input
                      checked={formData.shippingMethod === "express"}
                      className="text-[#8b7355] focus:ring-[#8b7355] w-5 h-5 border-[#7f756b]"
                      name="shippingMethod"
                      type="radio"
                      value="express"
                      onChange={handleChange}
                    />
                    <div>
                      <span className="block text-[18px] leading-[1.6] text-[#1a1c1a]">
                        Express Shipping
                      </span>
                      <span className="block text-[16px] leading-[1.6] text-[#4d453c]">
                        2-3 business days
                      </span>
                    </div>
                  </div>
                  <span className="text-[18px] leading-[1.6] text-[#1a1c1a] font-medium">
                    ₹99
                  </span>
                </label>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 mt-12 py-6 border-t border-[#d1c4b9]/20">
                <div className="flex items-center gap-2 text-[#4d453c]">
                  <span className="material-symbols-outlined text-[#8b7355] text-[20px]">
                    lock
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.05em]">
                    SSL Secure
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#4d453c]">
                  <span className="material-symbols-outlined text-[#8b7355] text-[20px]">
                    replay
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.05em]">
                    Easy Returns
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#4d453c]">
                  <span className="material-symbols-outlined text-[#8b7355] text-[20px]">
                    eco
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.05em]">
                    Eco-Friendly
                  </span>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-2/5">
            <div className="bg-[#f4f3f1] rounded-[24px] p-8 lg:p-10 sticky top-32">
              <h2
                className="text-[28px] font-medium leading-[1.4] text-[#715b3e] mb-8 border-b border-[#d1c4b9]/30 pb-6"
                style={{ fontFamily: "'EB Garamond', serif" }}
              >
                Order Summary
              </h2>
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-[#d1c4b9]/20">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#efeeeb] flex-shrink-0">
                  <img
                    alt="AquaFlow Original"
                    src="/product-1.jpeg"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-[18px] leading-[1.6] text-[#1a1c1a] mb-1">
                    AquaFlow Original
                  </h3>
                  <p className="text-[16px] leading-[1.6] text-[#4d453c] mb-2">
                    Sage Green
                  </p>
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[16px] leading-[1.6] text-[#4d453c]">
                      Qty: 1
                    </span>
                    <span className="text-[18px] leading-[1.6] text-[#1a1c1a]">
                      ₹1,499
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-[16px] leading-[1.6] text-[#4d453c]">
                    Subtotal
                  </span>
                  <span className="text-[16px] leading-[1.6] text-[#1a1c1a]">
                    ₹1,499
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[16px] leading-[1.6] text-[#4d453c]">
                    Shipping
                  </span>
                  <span className="text-[16px] leading-[1.6] text-[#1a1c1a]">
                    {shippingCost === 0 ? "Free" : `₹${shippingCost}`}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center mb-10 pt-6 border-t border-[#d1c4b9]/30">
                <span className="text-[18px] leading-[1.6] text-[#1a1c1a] font-semibold">
                  Total
                </span>
                <span
                  className="text-[28px] font-medium leading-[1.4] text-[#715b3e]"
                  style={{ fontFamily: "'EB Garamond', serif" }}
                >
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-[#8b7355] text-white text-[18px] font-medium py-4 px-8 rounded-full hover:bg-[#715b3e] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Continue to Payment
                    <span className="material-symbols-outlined text-[20px]">
                      arrow_forward
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-[#f4f3f1] border-t border-[#d1c4b9]/20 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 px-5 md:px-16 max-w-[1280px] mx-auto">
          <span
            className="text-xl text-[#715b3e] font-bold"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            AquaFlow
          </span>
          <div className="flex gap-6 text-[12px] font-semibold tracking-[0.05em] text-[#4d453c]">
            <a href="#" className="hover:text-[#715b3e] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#715b3e] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#715b3e] transition-colors">
              Help Center
            </a>
          </div>
          <span className="text-[16px] leading-[1.6] text-[#4d453c]">
            © 2024 AquaFlow. Consciously Crafted.
          </span>
        </div>
      </footer>
    </div>
  );
}