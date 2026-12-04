import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://restocorano.com';

const routeMeta: Record<string, { title: string; desc: string }> = {
  '/': {
    title: 'Corano - It Feels Like Home...Made',
    desc: 'Experience the true taste of charcoal grilling. At Corano, every single bite feels like home...made with passion, fire, and flavor.',
  },
  '/home': {
    title: 'Corano - Home',
    desc: 'Welcome to Corano. Experience the true taste of charcoal grilling with passion, fire, and flavor.',
  },
  '/menu': {
    title: 'Corano - Our Menu',
    desc: 'Explore our delicious selection of Sandwiches, Subs, Sajj, Mashewe (Grills), Salads, and Hot Mezza. Freshly prepared for you.',
  },
  '/about': {
    title: 'Corano - About & Visit Us',
    desc: "Find our location, opening hours, and contact details. We can't wait to welcome you to Corano.",
  },
  '/reviews': {
    title: 'Corano - Customer Reviews',
    desc: 'Read what our amazing customers have to say about their Corano experience, or leave a review of your own!',
  },
  '/admin': {
    title: 'Corano - Admin Dashboard',
    desc: 'Corano menu and store management dashboard.',
  },
};

const formatSlugLabel = (slug: string): string => {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    decoded = slug;
  }
  return decoded
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
};

const getRouteMeta = (pathname: string): { title: string; desc: string } => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const normalizedLower = normalized.toLowerCase();
  if (routeMeta[normalizedLower]) {
    return routeMeta[normalizedLower];
  }

  const segments = normalized.split('/').filter(Boolean);
  if (segments[0]?.toLowerCase() === 'menu') {
    if (segments.length >= 3) {
      const itemLabel = formatSlugLabel(segments[2]);
      if (itemLabel) {
        return {
          title: `Corano - ${itemLabel} | Menu`,
          desc: `Discover ${itemLabel} on the Corano menu. Freshly prepared with passion, fire, and flavor.`,
        };
      }
    }
    if (segments.length >= 2 && segments[1].toLowerCase() !== 'all') {
      const catLabel = formatSlugLabel(segments[1]);
      if (catLabel) {
        return {
          title: `Corano - ${catLabel} | Menu`,
          desc: `Explore ${catLabel} at Corano. Freshly prepared charcoal-grilled flavors made like home.`,
        };
      }
    }
    return routeMeta['/menu'];
  }

  return routeMeta['/'];
};

const PageMeta = () => {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    const meta = getRouteMeta(normalizedPath);
    const canonicalPath = normalizedPath.toLowerCase() === '/home' ? '/' : normalizedPath;
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

    // Update document title (browser tab)
    document.title = meta.title;

    const titleTag = document.querySelector('meta[name="title"]');
    if (titleTag) titleTag.setAttribute('content', meta.title);

    // Update meta description
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.desc);
    }

    // Update canonical link
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);

    // Update Open Graph tags for bots that execute JS (like Googlebot)
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.desc);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta.title);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', meta.desc);
  }, [location.pathname]);

  return null;
};

export default PageMeta;

