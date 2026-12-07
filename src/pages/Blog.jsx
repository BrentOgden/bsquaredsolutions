// src/pages/Blog.jsx
import React, { useEffect, useRef, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import hero from "../assets/aboutHero.png";
import SiteHero from "../components/SiteHero";
/* ✅ SEO (added; head-only, no visual changes) */
import SEO from "../components/SEO";
import { ROUTE_SEO } from "../data/seoData";

/* ── Minimal parallax util ──────────────────────────────────────────── */
function useParallax({ speed = 0.7, axis = "y", respectPRM = true } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (respectPRM && reduce) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const r = el.getBoundingClientRect();
        const offset = r.top + r.height / 2 - window.innerHeight / 2;
        const d = -offset * speed;
        el.style.transform =
          axis === "x" ? `translate3d(${d}px,0,0)` : `translate3d(0,${d}px,0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed, axis, respectPRM]);
  return ref;
}
function Parallax({ speed, axis, respectPRM = true, className = "", children }) {
  const ref = useParallax({ speed, axis, respectPRM });
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* ── Posts (sample) ─────────────────────────────────────────────────── */
const posts = [
  {
    "slug": "online-appointment-booking-for-service-businesses",
    "title": "Online Appointment Booking: When Should Your Website Confirm a Time?",
    "date": "December 7, 2026",
    "excerpt": "Choose between instant booking and appointment requests. Map staff, travel time, and cancellations before adding a scheduling tool to your website.",
    "image": "https://images.pexels.com/photos/28353121/pexels-photo-28353121.jpeg"
  },
  {
    "slug": "website-estimate-calculator",
    "title": "Does Your Service Business Need a Website Estimate Calculator?",
    "date": "November 23, 2026",
    "excerpt": "Decide whether a website estimate calculator is worth building. Test your pricing rules, handle exceptions, and choose when to show a range instead.",
    "image": "https://images.pexels.com/photos/669613/pexels-photo-669613.jpeg"
  },
  {
    slug: "small-business-website-cost-guide",
    title: "How Much Does a Small Business Website Cost? A Practical Guide",
    date: "November 9, 2026",
    excerpt:
      "Learn what affects small business website cost, how custom builds compare with templates, and what to include in a realistic project budget.",
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg",
  },
  {
    "slug": "website-technical-consulting-small-business",
    "title": "Website Technical Consulting: When Does a Small Business Need It?",
    "date": "October 26, 2026",
    "excerpt": "Learn when website technical consulting can help a small business solve performance, platform, SEO, integration, accessibility, and growth problems.",
    "image": "https://images.pexels.com/photos/1181346/pexels-photo-1181346.jpeg"
  },
  {
    "slug": "small-business-website-traffic-no-leads",
    "title": "Why Your Small Business Website Gets Traffic but No Leads",
    "date": "October 12, 2026",
    "excerpt": "Getting website traffic but no leads? Test your contact form, check which pages attract buyers, and find where potential customers stop before reaching out.",
    "image": "https://images.pexels.com/photos/669613/pexels-photo-669613.jpeg"
  },
  {
    slug: "local-seo-denver-small-businesses",
    title: "Local SEO for Denver Small Businesses: A Practical Guide",
    date: "September 28, 2026",
    excerpt:
      "Learn how Denver small businesses can improve local SEO through service pages, Google Business Profile optimization, reviews, content, and technical fixes.",
    image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
  },
   {
    slug: "small-business-website-redesign-timeline",
    title: "How Long Does a Small Business Website Redesign Take?",
    date: "September 14, 2026",
    excerpt:
      "Learn how long a small business website redesign takes, what affects the timeline, and how to prepare for a smoother, more efficient project.",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
  },
  {
    slug: "why-is-my-small-business-website-slow",
    title: "Why Is My Small Business Website Slow?",
    date: "August 31, 2026",
    excerpt:
      "Discover 10 common causes of a slow small business website and practical ways to improve page speed, user experience, SEO, and conversions.",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
  },
  {
    slug: "react-vs-wordpress-small-business-websites",
    title: "React vs. WordPress for Small Business Websites: Which Is Right?",
    date: "August 17, 2026",
    excerpt:
      "Learn what small business website maintenance should include, how often key tasks should be completed, and when ongoing suppoCompare React and WordPress for small business websites, including cost, performance, editing, SEO, maintenance, and long-term scalability.",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
  },
  {
    slug: "website-maintenance-for-small-businesses",
    title: "Website Maintenance for Small Businesses: What You Actually Need",
    date: "August 3, 2026",
    excerpt:
      "Learn what small business website maintenance should include, how often key tasks should be completed, and when ongoing support is worthwhile.",
    image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg",
  },
  {
    slug: "web-accessibility-basics-small-business-guide",
    title: "Web Accessibility Basics: A Practical Guide for Small Businesses",
    date: "July 20, 2026",
    excerpt:
      "Learn the essential web accessibility practices that help small business websites reach more customers and create better user experiences.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  },
  {
    slug: "seo-for-modern-javascript-react-nextjs",
    title: "SEO for Modern JavaScript: How to Rank React and Next.js Sites",
    date: "July 17, 2026",
    excerpt:
      "A practical guide to optimizing JavaScript-heavy websites for search engines, ensuring your custom React builds get crawled and ranked.",
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg",
  },
  {
    slug: "custom-react-tailwind-vs-page-builders",
    title: "Custom React & Tailwind vs. Page Builders: The Real Cost of Web Bloat",
    date: "July 13, 2026",
    excerpt:
      "Why custom-built React and Tailwind CSS websites outperform heavy page builders in speed, user experience, and long-term SEO.",
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
  },
  {
    slug: "why-website-maintenance-is-non-negotiable",
    title: "Why Website Maintenance Is Non-Negotiable for Small Businesses",
    date: "July 6, 2026",
    excerpt:
      "A practical guide explaining why regular website maintenance is crucial for security, user experience, and search engine rankings.",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
  },
  {
    slug: "custom-web-design-vs-templates",
    title: "Custom Web Design vs. Templates: Why Your Business Needs More Than a Theme",
    date: "June 30, 2026",
    excerpt:
      "An honest comparison between custom web design and pre-made templates, highlighting performance, SEO, and scalability for growing businesses.",
    image: "https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg",
  },
  {
    slug: "schema-markup-basics-faq-howto-localbusiness",
    title: "Schema Markup Basics: FAQ, HowTo, and LocalBusiness Explained",
    date: "December 20, 2025",
    excerpt:
      "A beginner-friendly guide to schema markup, including FAQ, HowTo, and LocalBusiness schema, and how they improve SEO visibility.",
    image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg",
  },
  {
    slug: "image-optimization-workflow-avif-webp-srcset-lazy-loading",
    title: "Image Optimization Workflow: AVIF, WebP, srcset, and Lazy Loading",
    date: "December 7, 2025",
    excerpt:
      "A practical image optimization workflow using AVIF, WebP, srcset, and lazy loading to improve performance and Core Web Vitals.",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
  },
  {
    slug: "hosting-domains-and-dns-plain-english-guide",
    title: "Hosting, Domains, and DNS: A Plain-English Guide",
    date: "November 23, 2025",
    excerpt:
      "A simple, plain-English explanation of hosting, domains, and DNS—and how small businesses should set them up correctly.",
    image: "https://images.pexels.com/photos/414659/pexels-photo-414659.jpeg",
  },
  {
    slug: "website-redesign-timeline-from-discovery-to-launch",
    title: "Website Redesign Timeline: From Discovery to Launch",
    date: "November 5, 2025",
    excerpt:
      "Prevent traffic drops during a redesign. Map URLs, preserve on-page SEO, ship clean 301s, and monitor Core Web Vitals with this practical launch plan.",
    image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
  },
  {
    slug: "12-analytics-events-every-small-business-should-track",
    title: "12 Analytics Events Every Small Business Should Track",
    date: "October 23, 2025",
    excerpt:
      "Discover the must-track analytics events that reveal how visitors use your website — so you can make smarter marketing and conversion decisions.",
    image: "https://images.pexels.com/photos/5716032/pexels-photo-5716032.jpeg",
  },
  {
    slug: "how-to-write-case-studies-that-actually-convert",
    title: "How to Write Case Studies That Actually Convert",
    date: "October 9, 2025",
    excerpt:
      "Learn how to craft compelling website case studies that build trust, highlight measurable results, and turn curious visitors into qualified leads.",
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
  },
  {
    slug: "content-strategy-made-simple-pages-posts-pillars",
    title: "Content Strategy Made Simple: Pages, Posts, and Pillars",
    date: "September 9, 2025",
    excerpt:
      "Learn how to simplify content strategy for your small business website by organizing around pages, blog posts, and pillar content that drive SEO and conversions.",
    image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg",
  },
  {
    slug: "custom-build-vs-cms",
    title: "Custom Build vs. CMS: How to Choose for Your Next Website",
    date: "August 25, 2025",
    excerpt:
      "Should you commission a custom React build or launch on a CMS like WordPress or Shopify? Here’s a quick, practical way to decide.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=2400&q=80",
  },
  {
    slug: "how-to-scope-a-website",
    title: "How to Scope a Website That Actually Meets Business Goals",
    date: "August 17, 2025",
    excerpt:
      "Learn how to write a website scope and requirements that tie directly to business goals, budget, and timeline—plus a free checklist.",
    image: "https://images.pexels.com/photos/196646/pexels-photo-196646.jpeg",
  },
  {
    slug: "small-business-website-pricing",
    title: "Small Business Website Pricing: What It Costs (and Why)",
    date: "July 27, 2025",
    excerpt:
      "A transparent breakdown of small business website costs—design, development, CMS, hosting, SEO, and ongoing maintenance.",
    image: "https://images.pexels.com/photos/20142092/pexels-photo-20142092.jpeg",
  },
  {
    slug: "seo-basics",
    title: "Small Business SEO: A Practical Starter Checklist",
    date: "July 17, 2025",
    excerpt:
      "Remote sensing is one of the most powerful tools in modern environmental science, GIS, and planning — but many people are still unsure what it actually means.",
    image: "https://images.pexels.com/photos/326518/pexels-photo-326518.jpeg",
  },
  {
    slug: "website-speed-core-vitals",
    title: "Website Speed Matters: How to Pass Core Web Vitals",
    date: "June 24, 2025",
    excerpt:
      "Remote sensing is one of the most powerful tools in modern environmental science, GIS, and planning — but many people are still unsure what it actually means.",
    image: "https://images.pexels.com/photos/15543042/pexels-photo-15543042.jpeg",
  },
  {
    slug: "diy-vs-custom-sites",
    title: "DIY vs. Custom Website: How to Choose the Right Path",
    date: "June 17, 2025",
    excerpt:
      "Remote sensing is one of the most powerful tools in modern environmental science, GIS, and planning — but many people are still unsure what it actually means.",
    image: "https://images.pexels.com/photos/10988366/pexels-photo-10988366.jpeg",
  },
  {
    slug: "website-maintenance",
    title: "What’s Typically Included in a Website Maintenance Plan (and What’s Not)",
    date: "June 2, 2025",
    excerpt:
      "A clear breakdown of what a professional website maintenance plan covers—security updates, backups, uptime monitoring, performance, SEO basics—and what typically requires a separate scope.",
    image: "https://images.pexels.com/photos/3912976/pexels-photo-3912976.jpeg",
  },
  {
    slug: "web-accessibility-wcag-22-small-business",
    title: "Small Business Web Accessibility: WCAG 2.2 Checklist & ADA Compliance Basics",
    date: "May 24, 2025",
    excerpt:
      "A practical, plain-English guide to making your small business website accessible—WCAG 2.2 essentials, ADA considerations, quick wins, and tools.",
    image: "https://images.pexels.com/photos/6980183/pexels-photo-6980183.jpeg",
  },
  {
    slug: "website-redesign-without-losing-seo",
    title: "Website Redesign Without Losing SEO: A Step-by-Step Migration Checklist",
    date: "May 17, 2025",
    excerpt:
      "Prevent traffic drops during a redesign. Map URLs, preserve on-page SEO, ship clean 301s, and monitor Core Web Vitals with this practical launch plan.",
    image: "https://images.pexels.com/photos/3912976/pexels-photo-3912976.jpeg",
  },
  {
    slug: "ga4-setup-small-business-conversion-tracking",
    title: "GA4 Setup for Small Businesses: Conversion Tracking with Google Tag Manager",
    date: "April 30, 2025",
    excerpt:
      "A practical guide to setting up Google Analytics 4, configuring events with Google Tag Manager, and tracking real conversions like form submissions, phone clicks, and email leads.",
    image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
  },
];

const SITE_URL = "https://bsquaredsolutions.io";

/* ── Pagination helpers ─────────────────────────────────────────────── */
const PAGE_SIZE = 6;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function usePageState(totalPages) {
  const [params, setParams] = useSearchParams();
  const raw = parseInt(params.get("page") || "1", 10);
  const current = clamp(Number.isNaN(raw) ? 1 : raw, 1, Math.max(totalPages, 1));

  const setPage = (p) => {
    const page = clamp(p, 1, Math.max(totalPages, 1));
    const next = new URLSearchParams(params);
    if (page === 1) next.delete("page");
    else next.set("page", String(page));
    setParams(next, { replace: false });
  };

  return [current, setPage];
}

function getPageNumbers(current, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 4, "...", total];
  if (current >= total - 2) return [1, "...", total - 3, total - 2, total - 1, total];
  return [1, "...", current - 1, current, current + 1, "...", total];
}

function Pagination({ totalPages, currentPage, onChange }) {
  if (totalPages <= 1) return null;

  const numbers = getPageNumbers(currentPage, totalPages);

  const baseBtn =
    "inline-flex items-center justify-center h-10 min-w-10 px-3 rounded-lg font-semibold transition " +
    "ring-1 ring-white/20 backdrop-blur-md";

  return (
    <nav
      aria-label="Blog pagination"
      className="mt-10 flex items-center justify-center gap-2 text-white"
    >
      <button
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`${baseBtn} bg-white/10 hover:bg-white/15 disabled:opacity-50`}
      >
        ← Prev
      </button>

      {numbers.map((n, i) =>
        n === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 text-white/70 select-none"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={n}
            onClick={() => onChange(n)}
            aria-current={n === currentPage ? "page" : undefined}
            className={
              n === currentPage
                ? `${baseBtn} bg-gradient-to-r from-[#0185e4] to-[#3d86ca] text-white`
                : `${baseBtn} bg-white/10 hover:bg-white/15`
            }
          >
            {n}
          </button>
        )
      )}

      <button
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`${baseBtn} bg-white/10 hover:bg-white/15 disabled:opacity-50`}
      >
        Next →
      </button>
    </nav>
  );
}

/* ── Page ───────────────────────────────────────────────────────────── */
export default function Blog() {
  const canonical = `${SITE_URL}/blog`;
  const ogImage = posts[0]?.image || `${SITE_URL}/og/blog.jpg`;

  const totalPages = Math.ceil(posts.length / PAGE_SIZE) || 1;
  const [currentPage, setCurrentPage] = usePageState(totalPages);

  const pagePosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return posts.slice(start, start + PAGE_SIZE);
  }, [currentPage]);

  /* ✅ JSON-LD (head-only; no visual changes) */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": canonical }
    ]
  };
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "B Squared Solutions Blog",
    "url": canonical,
    "blogPost": posts.map((p) => ({
      "@type": "BlogPosting",
      "headline": p.title,
      "url": `${SITE_URL}/blog/${p.slug}`,
      "image": p.image,
      "description": p.excerpt
    }))
  };

  return (
    <>
      {/* ✅ SEO component (added) */}
      <SEO
        {...ROUTE_SEO["/blog"]}
        image={ogImage}
        schema={[breadcrumbSchema, blogSchema]}
      />
      {/* HERO */}
   
        <SiteHero
          id="blog-hero"
          imageSrc={hero}
          kicker="From the Blog"
          title="Practical insights for better websites."
          subtitle="Web performance, UX, SEO, and real-world development tips to help you grow."


        />

    

      {/* CONTENT */}
      <section className="relative bg-[linear-gradient(120deg,_#0B3E73_0%,_#145DA0_50%,_#3D86CA_100%)]">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          <div className="mx-auto max-w-2xl lg:mx-0 mb-6">
            <h2 className="text-3xl font-semibold tracking-tight text-pretty text-white sm:text-4xl">
              Latest articles
            </h2>
            <p className="mt-2 text-white/80">
              Learn how to accelerate your site and convert more visitors.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-b from-black/65 to-black/60 glow glow-strong backdrop-blur-2xl ring-1 ring-white/20 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] p-6 md:p-10">
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {pagePosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onChange={setCurrentPage}
            />
          </div>
        </div>
      </section>
    </>
  );
}
