import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tom Wang — A little space for big ideas",
    short_name: "Tom",
    description:
      "Browser-native AI, reliable systems, and an interactive little workspace.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f0",
    theme_color: "#314f3d",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
