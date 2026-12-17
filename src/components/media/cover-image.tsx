"use client";

import { useState } from "react";
import Image from "next/image";

type CoverImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
};

export function CoverImage({ src, alt, sizes, priority = false }: CoverImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#18181b] px-6 text-center">
        <p className="text-sm text-zinc-300">{alt}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover object-center"
      onError={() => setFailed(true)}
    />
  );
}
