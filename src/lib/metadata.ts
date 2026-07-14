import type { Metadata } from 'next';
import { absoluteUrl, canonicalPath, siteConfig } from '@/config/site';

type PageMetadata = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = '/',
  image = siteConfig.socialImage,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false
}: PageMetadata): Metadata {
  const canonical = absoluteUrl(canonicalPath(path));
  const imageUrl = absoluteUrl(image);
  const base: Metadata = {
    title,
    description,
    authors: [{ name: siteConfig.author, url: absoluteUrl('/about-author') }],
    publisher: siteConfig.name,
    alternates: {
      canonical,
      types: {
        'application/rss+xml': absoluteUrl(siteConfig.rssPath)
      }
    },
    robots: noindex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} social preview`
        }
      ],
      locale: 'en_US'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl]
    }
  };

  if (type === 'article') {
    base.openGraph = {
      ...base.openGraph,
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: [siteConfig.author]
    };
  }

  return base;
}
