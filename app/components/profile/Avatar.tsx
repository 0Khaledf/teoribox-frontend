"use client";

import Avatar from "../ui/Avatar";

interface Props {
  src?: string;
  alt?: string;
}

export default function ProfileAvatar({
  src,
  alt = "User Avatar",
}: Props) {
  return <Avatar src={src} alt={alt} size="md" />;
}
