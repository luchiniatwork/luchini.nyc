/**
 * HTML templating utilities for server-side rendering with HTMX
 */

export interface LayoutOptions {
  title?: string;
  description?: string;
  author?: string;
  currentPath?: string;
  enableAnalytics?: boolean;
  /** Path used for the canonical link and og:url (e.g. "/posts/my-post") */
  canonicalPath?: string;
  ogType?: "website" | "article";
  /** Absolute URL or site-relative path for og:image / twitter:image */
  ogImage?: string;
  /** Date (YYYY-MM-DD) emitted as article:published_time for articles */
  publishedTime?: string;
  /** Emitted as article:tag meta entries for articles */
  tags?: string[];
  /** Pre-serialized JSON-LD schema; embedded with script-tag sanitization */
  jsonLd?: string;
}

// Check if we're in production (analytics only enabled in production)
export const isProduction = process.env.NODE_ENV === "production";

const defaultOptions: LayoutOptions = {
  title: "Tiago Luchini",
  description:
    "CTO, Digital Product Innovation Strategist, Business Leader, and Engineer",
  author: "Tiago Luchini",
  currentPath: "/",
  enableAnalytics: isProduction,
};

// Google Analytics 4 Measurement ID (only used in production)
const GA4_MEASUREMENT_ID = "G-C3BX0EC0LK";

// Canonical origin for absolute URLs in meta tags
const BASE_URL = "https://luchini.nyc";

/**
 * Generate GA4 tracking script
 */
function analyticsScript(): string {
  return `
  <!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4_MEASUREMENT_ID}');

    // Track in-site HTMX navigations (hx-boost, hx-target swaps, and browser history restore)
    (function() {
      var lastTrackedPath = window.location.pathname + window.location.search;
      function trackPageView() {
        var currentPath = window.location.pathname + window.location.search;
        if (currentPath === lastTrackedPath) return;
        lastTrackedPath = currentPath;
        gtag('event', 'page_view', {
          page_location: window.location.origin + currentPath,
          page_path: currentPath,
          page_title: document.title,
        });
      }
      document.addEventListener('htmx:afterSettle', trackPageView);
      document.addEventListener('htmx:historyRestore', trackPageView);
    })();
  </script>`;
}

// escapeHtml (declared below, hoisted) sanitizes every frontmatter-derived
// value interpolated into the head — titles/excerpts regularly contain
// quotes and angle brackets that would otherwise break out of attributes.
export function layout(content: string, options: LayoutOptions = {}): string {
  const {
    title,
    description,
    author,
    currentPath,
    enableAnalytics,
    canonicalPath,
    ogType,
    ogImage,
    publishedTime,
    tags,
    jsonLd,
  } = { ...defaultOptions, ...options };
  const safeTitle = escapeHtml(title ?? "");
  const safeDescription = escapeHtml(description ?? "");
  const safeAuthor = escapeHtml(author ?? "");
  const canonicalUrl = canonicalPath
    ? `${BASE_URL}${canonicalPath}`
    : undefined;
  const resolvedOgImage = escapeHtml(
    ogImage
      ? ogImage.startsWith("http")
        ? ogImage
        : `${BASE_URL}${ogImage}`
      : `${BASE_URL}/img/avatar.jpg`,
  );
  const articleMeta =
    ogType === "article"
      ? [
          publishedTime
            ? `<meta property="article:published_time" content="${escapeHtml(publishedTime)}">`
            : "",
          ...(tags ?? []).map(
            (tag) =>
              `<meta property="article:tag" content="${escapeHtml(tag)}">`,
          ),
        ]
          .filter(Boolean)
          .join("\n  ")
      : "";

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  ${enableAnalytics ? analyticsScript() : ""}
  <meta name="description" content="${safeDescription}">
  <meta name="author" content="${safeAuthor}">
  <meta name="keywords" content="Technology, Leadership, Clojure, Software Engineering, CTO">
  
  <!-- Canonical -->
  ${canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : ""}

  <!-- Open Graph -->
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:type" content="${ogType ?? "website"}">
  <meta property="og:url" content="${canonicalUrl ? escapeHtml(canonicalUrl) : BASE_URL}">
  <meta property="og:image" content="${resolvedOgImage}">
  ${articleMeta}

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@tiagoluchini">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDescription}">
  <meta name="twitter:image" content="${resolvedOgImage}">
  
  <!-- Favicon -->
  <link rel="icon" type="image/x-icon" href="/img/ico/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/img/ico/apple-icon-180x180.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/img/ico/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/img/ico/favicon-16x16.png">

  <meta name="theme-color" content="#110838">
  
  <!-- RSS Feed -->
  <link rel="alternate" type="application/rss+xml" title="Tiago Luchini" href="/feed.xml">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  
  <!-- Styles -->
  <link rel="stylesheet" href="/output.css">

  ${
    jsonLd
      ? `<!-- Structured data -->
  <script type="application/ld+json">${jsonLd.replace(/<\//g, "<\\/")}</script>
  `
      : ""
  }

  <!-- HTMX -->
  <script src="https://unpkg.com/htmx.org@2.0.4" defer></script>
  <script>
    // HTMX event handlers for smooth transitions (in <head> so hx-boost body swaps do not duplicate listeners)
    document.addEventListener('htmx:beforeSwap', function() {
      document.getElementById('main-content')?.classList.add('opacity-50');
    });
    document.addEventListener('htmx:afterSwap', function() {
      document.getElementById('main-content')?.classList.remove('opacity-50');
      updateActiveNavLink();
      closeDrawer();
    });

    // Handle browser back/forward navigation (history restore)
    document.addEventListener('htmx:historyRestore', function() {
      document.getElementById('main-content')?.classList.remove('opacity-50');
      updateActiveNavLink();
      closeDrawer();
    });

    // Close mobile drawer after navigation
    function closeDrawer() {
      const drawer = document.getElementById('nav-drawer');
      if (drawer) drawer.checked = false;
    }

    // Update active navigation link based on current URL
    function updateActiveNavLink() {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('nav a[href], .drawer-side a[href]');

      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isActive = href === '/'
          ? currentPath === '/'
          : currentPath.startsWith(href);

        if (isActive) {
          link.classList.add('btn-active', 'text-secondary');
        } else {
          link.classList.remove('btn-active', 'text-secondary');
        }
      });
    }
  </script>
</head>
<body class="min-h-screen bg-base-100 text-base-content" hx-boost="true">
  <!-- Loading indicator -->
  <div id="loading-indicator" class="htmx-indicator fixed top-0 left-0 right-0 z-50">
    <div class="h-1 bg-secondary animate-pulse"></div>
  </div>
  
  <!-- Mobile drawer wrapper -->
  <div class="drawer">
    <input id="nav-drawer" type="checkbox" class="drawer-toggle" />
    
    <!-- Page content -->
    <div class="drawer-content">
      <!-- Header (outside container for full-width sticky) -->
      ${header(currentPath)}
      
      <div class="container mx-auto px-4 max-w-4xl">
        <!-- Main content with transition -->
        <main id="main-content" class="py-8 transition-opacity duration-200">
          ${content}
        </main>
        
        <!-- Footer -->
        ${footer()}
      </div>
    </div>
    
    <!-- Mobile drawer sidebar -->
    ${mobileDrawer(currentPath)}
  </div>
</body>
</html>`;
}

/** Navigation links configuration */
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Writing" },
  { href: "/open-source", label: "Open Source" },
  { href: "/awards", label: "Awards" },
];

/** Social links configuration */
const socialLinks = [
  {
    href: "https://twitter.com/tiagoluchini",
    label: "Twitter",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  },
  {
    href: "https://github.com/luchiniatwork",
    label: "GitHub",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
  },
  {
    href: "https://linkedin.com/in/tiagoluchini",
    label: "LinkedIn",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  },
  {
    href: "mailto:tiago@luchini.nyc",
    label: "Email",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>`,
  },
];

/** Hamburger menu icon */
const hamburgerIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>`;

/**
 * Header with navigation
 */
export function header(currentPath: string = "/"): string {
  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath?.startsWith(href);
  };

  return `
    <header class="sticky top-0 z-40 bg-base-100 shadow-sm">
      <div class="container mx-auto px-4 max-w-4xl py-4">
        <div class="flex items-center justify-between">
          <!-- Hamburger button (mobile only) -->
          <label for="nav-drawer" class="btn btn-ghost btn-square sm:hidden" aria-label="Open menu">
            ${hamburgerIcon}
          </label>
          
          <!-- Logo/Name -->
          <a href="/" class="text-xl font-bold hover:text-secondary transition-colors">
            Tiago Luchini
          </a>
          
          <!-- Desktop Navigation (hidden on mobile) -->
          <div class="hidden sm:flex items-center gap-4 ml-auto">
            <nav class="flex items-center gap-1">
              ${navLinks
                .map(
                  (link) => `
                <a href="${link.href}" 
                   class="btn btn-ghost btn-sm ${isActive(link.href) ? "btn-active text-secondary" : ""}"
                   hx-indicator="#loading-indicator"
                   hx-target="#main-content"
                   hx-select="main#main-content > *"
                   hx-swap="innerHTML show:window:top">
                  ${link.label}
                </a>
              `,
                )
                .join("")}
            </nav>
            
            <!-- Social links -->
            <div class="flex items-center gap-1 border-l border-base-300 pl-4">
              ${socialLinks
                .map(
                  (link) => `
                <a href="${link.href}" 
                   class="btn btn-ghost btn-sm btn-square" 
                   aria-label="${link.label}" 
                   ${link.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'} 
                   hx-boost="false">
                  ${link.icon}
                </a>
              `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </header>`;
}

/**
 * Mobile drawer sidebar
 */
export function mobileDrawer(currentPath: string = "/"): string {
  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath?.startsWith(href);
  };

  return `
    <div class="drawer-side z-50">
      <label for="nav-drawer" class="drawer-overlay" aria-label="Close menu"></label>
      <div class="menu bg-base-200 min-h-full w-64 p-4">
        <!-- Drawer header -->
        <div class="mb-4 pb-4 border-b border-base-300">
          <span class="text-lg font-bold">Tiago Luchini</span>
        </div>
        
        <!-- Navigation links -->
        <ul class="space-y-1">
          ${navLinks
            .map(
              (link) => `
            <li>
              <a href="${link.href}" 
                 class="btn btn-ghost justify-start ${isActive(link.href) ? "btn-active text-secondary" : ""}"
                 hx-indicator="#loading-indicator"
                 hx-target="#main-content"
                 hx-select="main#main-content > *"
                 hx-swap="innerHTML show:window:top">
                ${link.label}
              </a>
            </li>
          `,
            )
            .join("")}
        </ul>
        
        <!-- Social links -->
        <div class="mt-auto pt-4 border-t border-base-300">
          <p class="text-sm opacity-60 mb-2">Connect</p>
          <div class="flex items-center gap-1">
            ${socialLinks
              .map(
                (link) => `
              <a href="${link.href}" 
                 class="btn btn-ghost btn-sm btn-square" 
                 aria-label="${link.label}" 
                 ${link.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'} 
                 hx-boost="false">
                ${link.icon}
              </a>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>`;
}

/**
 * Footer component
 */
export function footer(): string {
  const year = new Date().getFullYear();

  return `
    <footer class="py-8 border-t border-base-300">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <!-- Social links -->
        <div class="flex items-center gap-2">
          <a href="https://twitter.com/tiagoluchini" class="btn btn-ghost btn-sm btn-square" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://github.com/luchiniatwork" class="btn btn-ghost btn-sm btn-square" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
          <a href="https://linkedin.com/in/tiagoluchini" class="btn btn-ghost btn-sm btn-square" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
          <a href="mailto:tiago@luchini.nyc" class="btn btn-ghost btn-sm btn-square" aria-label="Email">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>
          </a>
        </div>
        
        <!-- Copyright -->
        <p class="text-sm opacity-60">
          &copy; ${year} Tiago Luchini
        </p>
      </div>
    </footer>`;
}

/**
 * Simple navigation for internal pages (deprecated - using header now)
 */
export function nav(_currentPath: string = "/"): string {
  // Kept for backwards compatibility, but header() is now preferred
  return "";
}

/**
 * Card component for content sections
 */
export function card(
  title: string,
  content: string,
  className: string = "",
): string {
  return `
    <div class="card bg-base-200 ${className}">
      <div class="card-body">
        <h2 class="card-title">${title}</h2>
        ${content}
      </div>
    </div>`;
}

/**
 * Escape HTML to prevent XSS
 */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m] || m);
}

/**
 * Reading time estimate
 */
export function readingTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}
