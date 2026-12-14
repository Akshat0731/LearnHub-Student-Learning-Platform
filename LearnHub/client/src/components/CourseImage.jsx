import { useEffect, useState } from "react";

const PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="100%" height="100%" fill="#ffe8d6"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#cc5200">No image</text></svg>'
  );

// never shows a broken picture
export default function CourseImage({ src, ...props }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [src]);
  return <img {...props} src={!src || broken ? PLACEHOLDER : src} onError={() => setBroken(true)} />;
}
