"use client";

import { categories } from "@/data/products";
import { useState } from "react";

export default function CategoryBar() {
  const [active, setActive] = useState(categories[0]);

  return (
    <div className="w-full bg-pizza-green shadow-md sticky top-16 z-40 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
        <div className="flex space-x-8 text-white font-medium py-3 whitespace-nowrap">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActive(cat)}
              className={`pb-1 border-b-2 transition-colors duration-200 ${
                active === cat
                  ? "border-yellow-400 text-yellow-400 font-bold"
                  : "border-transparent hover:text-yellow-300 hover:border-yellow-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
