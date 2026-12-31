import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { GUIDE_ARTICLES, getGuideCoverPhoto } from './data/guides';

export function render(pathname = '/'): string {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>,
  );
}

export const GUIDE_ROUTE_SPECS = GUIDE_ARTICLES.map((guide) => {
  const cover = getGuideCoverPhoto(guide);
  return {
    slug: guide.slug,
    path: guide.path,
    shortTitle: guide.shortTitle,
    title: guide.title,
    metaDescription: guide.metaDescription,
    h1: guide.h1,
    publishedDate: guide.publishedDate,
    modifiedDate: guide.modifiedDate,
    imageUrl: `https://chothuexemay.quangdev.id.vn${cover.jpgSrc}`,
    imageAlt: cover.altText,
    imageWidth: cover.width,
    imageHeight: cover.height,
  };
});
