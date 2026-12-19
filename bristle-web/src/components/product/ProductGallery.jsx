"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[var(--radius-md)] bg-background">
        <Image src={images[active]} alt={name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
      </div>
      <div className="mt-3 flex gap-2">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`relative h-20 w-20 overflow-hidden rounded-[var(--radius-sm)] border ${index === active ? "border-primary" : "border-border"}`}
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
          >
            <Image src={image} alt="" fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  );
}
