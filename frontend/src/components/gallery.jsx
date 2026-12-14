"use client";

import { useState } from "react";

// Main image + thumbnail row on the product page.
export default function Gallery({ images = [], name }) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return (
      <div className="card flex aspect-square items-center justify-center text-5xl font-bold text-stone-300">
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <div>
      <div className="card aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[active]} alt={name} className="h-full w-full object-cover" />
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              className={`h-16 w-16 overflow-hidden rounded-lg border-2 ${
                i === active ? "border-yellow-400" : "border-stone-200"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
