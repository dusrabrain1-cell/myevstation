"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-GE6NE2HN2P";

export default function GoogleAnalytics() {
  const pathname = usePathname();

  // Send sanitized page views from Next.js routes only (never query strings).
  useEffect(() => {
    if (!measurementId || !pathname) return;
    // Keep Vercel preview and local-development traffic out of production GA4 reports.
    if (!["myevstation.co.in", "www.myevstation.co.in"].includes(window.location.hostname)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("event", "page_view", {
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    if (!measurementId) return;

    const trackClick = (event: MouseEvent) => {
      // Only measure contact CTA activity on the canonical production host.
      if (!["myevstation.co.in", "www.myevstation.co.in"].includes(window.location.hostname)) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.href;
      const linkText = link.textContent?.trim().slice(0, 100) || "Contact link";

      // Measure navigation to the contact page separately from direct contact-method clicks.
      // Keep attribution bounded and never forward arbitrary query strings to GA4.
      const contactPageUrl = new URL(href, window.location.origin);
      if (
        contactPageUrl.origin === window.location.origin &&
        ["/contact", "/contact/"].includes(contactPageUrl.pathname)
      ) {
        const rawSource = contactPageUrl.searchParams.get("source") || "";
        const contactSource = /^[a-zA-Z0-9_-]{1,80}$/.test(rawSource) ? rawSource : undefined;
        const contactPageParams = {
          link_url: `${window.location.origin}/contact`,
          link_text: linkText,
          page_location: `${window.location.origin}${window.location.pathname}`,
          page_path: window.location.pathname,
          page_title: document.title,
          cta_location: link.dataset.ctaLocation || "unlabelled",
          cta_audience: link.dataset.ctaAudience || "unspecified",
          ...(contactSource ? { contact_source: contactSource } : {}),
        };
        window.gtag?.("event", "contact_page_click", contactPageParams);
        window.gtag?.("event", "contact_cta_click", {
          ...contactPageParams,
          contact_method: "contact_page",
        });
      }

      let contactMethod: "whatsapp" | "phone" | "email" | null = null;

      if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) {
        contactMethod = "whatsapp";
      } else if (href.startsWith("tel:")) {
        contactMethod = "phone";
      } else if (href.startsWith("mailto:")) {
        contactMethod = "email";
      }

      // Never send WhatsApp message query strings, phone numbers, or email addresses to analytics.
      const safeLinkUrl = contactMethod === "whatsapp"
        ? (() => {
            const url = new URL(href);
            return `${url.origin}${url.pathname}`;
          })()
        : contactMethod === "phone"
          ? "tel:"
          : contactMethod === "email"
            ? "mailto:"
            : href;
      const eventParams = {
        link_url: safeLinkUrl,
        link_text: linkText,
        page_location: `${window.location.origin}${window.location.pathname}`,
        page_path: window.location.pathname,
        page_title: document.title,
        cta_location: link.dataset.ctaLocation || "unlabelled",
        cta_audience: link.dataset.ctaAudience || "unspecified",
      };

      if (contactMethod === "whatsapp") {
        window.gtag?.("event", "whatsapp_click", eventParams);
      } else if (contactMethod === "phone") {
        window.gtag?.("event", "phone_click", eventParams);
      } else if (contactMethod === "email") {
        window.gtag?.("event", "email_click", eventParams);
      }

      if (contactMethod) {
        window.gtag?.("event", "contact_cta_click", {
          ...eventParams,
          contact_method: contactMethod,
          cta_location: eventParams.cta_location,
          cta_audience: eventParams.cta_audience,
        });
      }
    };

    const trackFormSuccess = () => {
      window.gtag?.("event", "generate_lead", {
        method: "website_contact_form",
        page_location: `${window.location.origin}${window.location.pathname}`,
        page_path: window.location.pathname,
        page_title: document.title,
      });
    };

    document.addEventListener("click", trackClick);
    window.addEventListener("myevstation:lead-submitted", trackFormSuccess);
    return () => {
      document.removeEventListener("click", trackClick);
      window.removeEventListener("myevstation:lead-submitted", trackFormSuccess);
    };
  }, []);

  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
          window.gtag('config', '${measurementId}', { anonymize_ip: true, send_page_view: false });
        `}
      </Script>
    </>
  );
}
