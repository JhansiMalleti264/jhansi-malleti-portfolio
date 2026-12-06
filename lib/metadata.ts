import type { Metadata } from "next";
import { assetPath, BASE_PATH } from "./paths";

export const siteConfig = {
  name: "Jhansi Malleti",
  description:
    "UI/UX Designer passionate about creating intuitive, meaningful, and visually engaging digital experiences.",
  url: `https://jhansimalleti264.github.io${BASE_PATH}`,
  ogImage: "/jhansi.webp",
  creator: "Jhansi Malleti",
  authors: [
    {
      name: "Jhansi Malleti",
      url: "https://www.linkedin.com/in/jhansi-malleti-58666a259",
    },
  ],
  keywords: [
    "Jhansi Malleti",
    "UI/UX Designer",
    "portfolio",
    "Figma",
    "Product Design",
    "User Research",
    "Design Systems",
  ],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/`,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: assetPath(siteConfig.ogImage),
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [assetPath(siteConfig.ogImage)],
    creator: siteConfig.creator,
  },
  icons: {
    icon: assetPath("/jm-favicon.png"),
    shortcut: assetPath("/jm-favicon.png"),
    apple: assetPath("/jm-favicon.png"),
  },
  manifest: assetPath("/site.webmanifest"),
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const route = path.replace(/^\/+|\/+$/g, "");
  const url = new URL(route ? `${route}/` : "", `${siteConfig.url}/`).toString();
  const ogImage = image ?? siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      url,
      images: [
        {
          url: assetPath(ogImage),
          alt: title ?? siteConfig.name,
        },
      ],
    },
    twitter: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      images: [assetPath(ogImage)],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
