
import { useState, useEffect } from "react";

function Home() {
  // ================= SLIDER =================
  const images = [ "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80", 
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1600&q=80", ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const previousSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // ================= PRODUCTS =================
 const products = [ { id: 1, name: "Premium T-Shirt", price: 799, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80", rating: 4.5, }, { id: 2, name: "Classic Sneakers", price: 1499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", rating: 4.8, }, { id: 3, name: "Stylish Watch", price: 2499, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80", rating: 4.6, }, { id: 4, name: "Leather Backpack", price: 1299, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80", rating: 4.7, }, ];

  return (
    <div>

      {/* ================= HERO SLIDER ================= */}
      <section className="relative w-full h-[500px] overflow-hidden">

        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Slide ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover
              transition-opacity duration-700
              ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0"
              }`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to MyStore
          </h1>

          <p className="text-lg md:text-xl mb-6">
            Discover amazing products at the best prices
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
            Shop Now
          </button>
        </div>

        {/* Previous */}
        <button
          onClick={previousSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2
                     bg-white/30 hover:bg-white/50
                     text-white w-10 h-10 rounded-full text-2xl"
        >
          ‹
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2
                     bg-white/30 hover:bg-white/50
                     text-white w-10 h-10 rounded-full text-2xl"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentSlide
                  ? "bg-white"
                  : "bg-white/50"
              }`}
            ></button>
          ))}
        </div>
      </section>


      {/* ================= PRODUCTS ================= */}
      <section className="py-16 bg-gray-50">

        {/* Heading */}
        <div className="max-w-7xl mx-auto px-4 text-center mb-12">

          <p className="text-blue-600 font-semibold uppercase tracking-wide">
            Our Collection
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-3">
            Explore our most popular products
          </p>

        </div>


        {/* Product Grid */}
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden
                           shadow-md hover:shadow-xl
                           transition duration-300
                           group"
              >

                {/* Product Image */}
                <div className="h-64 overflow-hidden bg-gray-100">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover
                               group-hover:scale-105
                               transition duration-500"
                  />

                </div>


                {/* Product Details */}
                <div className="p-5">

                  <h3 className="text-lg font-semibold text-gray-800">
                    {product.name}
                  </h3>


                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">

                    <span className="text-yellow-400">
                      ★
                    </span>

                    <span className="text-gray-600 text-sm">
                      {product.rating}
                    </span>

                  </div>


                  {/* Price + Button */}
                  <div className="flex items-center justify-between mt-4">

                    <p className="text-xl font-bold text-blue-600">
                      ₹{product.price}
                    </p>

                    <button
                      className="bg-blue-600
                                 hover:bg-blue-700
                                 text-white
                                 px-4 py-2
                                 rounded-lg
                                 text-sm
                                 transition"
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
      
{/* ================= FOOTER ================= */}
<footer className="bg-gray-900 text-gray-300">

  {/* Main Footer */}
  <div className="max-w-7xl mx-auto px-6 py-12">

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Brand */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">
          MyStore
        </h2>

        <p className="text-gray-400 leading-relaxed">
          Your one-stop destination for quality products,
          amazing deals, and a great shopping experience.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-6">
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center
                       rounded-full bg-gray-800
                       hover:bg-blue-600 hover:text-white
                       transition"
          >
            f
          </a>

          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center
                       rounded-full bg-gray-800
                       hover:bg-blue-600 hover:text-white
                       transition"
          >
            𝕏
          </a>

          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center
                       rounded-full bg-gray-800
                       hover:bg-pink-600 hover:text-white
                       transition"
          >
            ◎
          </a>

          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center
                       rounded-full bg-gray-800
                       hover:bg-red-600 hover:text-white
                       transition"
          >
            ▶
          </a>
        </div>
      </div>


      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Quick Links
        </h3>

        <ul className="space-y-3">
          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Products
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>


      {/* Customer Service */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Customer Service
        </h3>

        <ul className="space-y-3">
          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              FAQ
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Shipping & Delivery
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Return Policy
            </a>
          </li>

          <li>
            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Privacy Policy
            </a>
          </li>
        </ul>
      </div>


      {/* Contact */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Contact Us
        </h3>

        <ul className="space-y-4 text-gray-400">

          <li className="flex gap-3">
            <span>📍</span>
            <span>
              New Delhi, India
            </span>
          </li>

          <li className="flex gap-3">
            <span>📧</span>
            <span>
              support@mystore.com
            </span>
          </li>

          <li className="flex gap-3">
            <span>📞</span>
            <span>
              +91 98765 43210
            </span>
          </li>

        </ul>
      </div>

    </div>
  </div>


  {/* Bottom Footer */}
  <div className="border-t border-gray-800">

    <div className="max-w-7xl mx-auto px-6 py-5
                    flex flex-col md:flex-row
                    justify-between items-center
                    gap-3">

      <p className="text-sm text-gray-500">
        © 2026 MyStore. All rights reserved.
      </p>

      <div className="flex gap-6 text-sm">
        <a
          href="#"
          className="hover:text-white transition"
        >
          Terms & Conditions
        </a>

        <a
          href="#"
          className="hover:text-white transition"
        >
          Privacy Policy
        </a>
      </div>

    </div>

  </div>

</footer>
```

    </div>
  );
}

export default Home;

