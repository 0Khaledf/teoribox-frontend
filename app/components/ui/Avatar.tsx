"use client";

import Image from "next/image";
import { useState } from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

const avatarSizes = {
  sm: { container: "h-10 w-10", image: 40, text: "text-sm" },
  md: { container: "h-12 w-12", image: 48, text: "text-base" },
  lg: { container: "h-14 w-14", image: 56, text: "text-lg" },
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Avatar({
  src,
  alt = "User Avatar",
  size = "sm",
  onClick,
  className = "",
}: AvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const currentSize = avatarSizes[size];
  const showImage = Boolean(src) && !imageFailed;

  const classes = `
    ${currentSize.container}
    overflow-hidden
    rounded-full
    border-2
    border-[#5965F3]
    bg-[#2B3448]
    transition
    ${onClick ? "cursor-pointer hover:scale-105 hover:border-[#7480FF]" : ""}
    ${className}
  `;

  const content = showImage ? (
    <Image
      src={src as string}
      alt={alt}
      width={currentSize.image}
      height={currentSize.image}
      unoptimized
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover"
    />
  ) : (
    <div
      className={`flex h-full w-full items-center justify-center font-semibold text-white ${currentSize.text}`}
      aria-hidden="true"
    >
      {getInitials(alt)}
    </div>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes} aria-label={alt}>
        {content}
      </button>
    );
  }

  return (
    <div className={classes} aria-label={alt}>
      {content}
    </div>
  );
}
