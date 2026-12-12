import type { Metadata } from "next";
import { SITE, whatsappHref } from "@/lib/constants";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableBody } from "@/components/custom/PortableBody";
import { articleBySlugQuery, articleSlugsQuery, sanityFetch, urlFor } from "@/lib/sanity";
import type { PortableTextBlock } from "@portabletext/types";
import { blogOne, blogTwo, blogThree, blogFour, blogFive, blogSix, blogSeven, blogEight, blogNine, blogTen, blogEleven, blogTwelve, blogThirteen, blogFourteen, blogFifteen, blogSixteen, blogSeventeen, blogEighteen, blogNineteen, blogTwenty, blogTwentyOne, blogTwentyTwo, blogTwentyThree, blogTwentyFour, blogTwentyFive, blogTwentySix, blogTwentySeven, blogTwentyEight, blogTwentyNine, blogThirty, blogThirtyOne, blogThirtyTwo, blogThirtyThree, blogThirtyFour, blogThirtyFive } from "@/lib/blog-fallbacks";

type Article = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  author?: string;
  categories?: string[];
  publishedAt?: string;
  coverImage?: { asset?: { _ref?: string } };
  body?: PortableTextBlock[];
  seo?: { metaTitle?: string; metaDescription?: string; ogImage?: { asset?: { _ref?: string } } };
};

type PageProps = { params: Promise<{ slug: string }> };

async function getArticle(slug: string) {
  // Keep the actively maintained franchise guide in sync with its SEO fallback content.
  if (slug === blogSeven.slug) return blogSeven as Article;
  if (slug === blogTwo.slug) return blogTwo as Article;
  if (slug === blogThree.slug) return blogThree as Article;
  if (slug === blogSix.slug) return blogSix as Article;
  if (slug === blogEleven.slug) return blogEleven as Article;
  if (slug === blogNineteen.slug) return blogNineteen as Article;
  if (slug === blogSixteen.slug) return blogSixteen as Article;
  try {
    const article = await sanityFetch<Article | null>(articleBySlugQuery, { slug });
    if (article?.body?.length) return article;
  } catch (error) {
    console.error("[blog detail] Sanity article fetch failed:", error);
  }
  if (slug === blogOne.slug) return blogOne as Article;
  if (slug === blogTwo.slug) return blogTwo as Article;
  if (slug === blogThree.slug) return blogThree as Article;
  if (slug === blogFour.slug) return blogFour as Article;
  if (slug === blogFive.slug) return blogFive as Article;
  if (slug === blogSix.slug) return blogSix as Article;
  if (slug === blogSeven.slug) return blogSeven as Article;
  if (slug === blogEight.slug) return blogEight as Article;
  if (slug === blogNine.slug) return blogNine as Article;
  if (slug === blogTen.slug) return blogTen as Article;
  if (slug === blogEleven.slug) return blogEleven as Article;
  if (slug === blogTwelve.slug) return blogTwelve as Article;
  if (slug === blogThirteen.slug) return blogThirteen as Article;
  if (slug === blogFourteen.slug) return blogFourteen as Article;
  if (slug === blogFifteen.slug) return blogFifteen as Article;
  if (slug === blogSixteen.slug) return blogSixteen as Article;
  if (slug === blogSeventeen.slug) return blogSeventeen as Article;
  if (slug === blogEighteen.slug) return blogEighteen as Article;
  if (slug === blogNineteen.slug) return blogNineteen as Article;
  if (slug === blogTwenty.slug) return blogTwenty as Article;
  if (slug === blogTwentyOne.slug) return blogTwentyOne as Article;
  if (slug === blogTwentyTwo.slug) return blogTwentyTwo as Article;
  if (slug === blogTwentyThree.slug) return blogTwentyThree as Article;
  if (slug === blogTwentyFour.slug) return blogTwentyFour as Article;
  if (slug === blogTwentyFive.slug) return blogTwentyFive as Article;
  if (slug === blogTwentySix.slug) return blogTwentySix as Article;
  if (slug === blogTwentySeven.slug) return blogTwentySeven as Article;
  if (slug === blogTwentyEight.slug) return blogTwentyEight as Article;
  if (slug === blogTwentyNine.slug) return blogTwentyNine as Article;
  if (slug === blogThirty.slug) return blogThirty as Article;
  if (slug === blogThirtyOne.slug) return blogThirtyOne as Article;
  if (slug === blogThirtyTwo.slug) return blogThirtyTwo as Article;
  if (slug === blogThirtyThree.slug) return blogThirtyThree as Article;
  if (slug === blogThirtyFour.slug) return blogThirtyFour as Article;
  if (slug === blogThirtyFive.slug) return blogThirtyFive as Article;
  return null;
}

export async function generateStaticParams() {
  try {
    const slugs = await sanityFetch<{ slug: string }[]>(articleSlugsQuery);
    return [...new Set([blogOne.slug, blogTwo.slug, blogThree.slug, blogFour.slug, blogFive.slug, blogSix.slug, blogSeven.slug, blogEight.slug, blogNine.slug, blogTen.slug, blogEleven.slug, blogTwelve.slug, blogThirteen.slug, blogFourteen.slug, blogFifteen.slug, blogSixteen.slug, blogSeventeen.slug, blogEighteen.slug, blogNineteen.slug, blogTwenty.slug, blogTwentyOne.slug, blogTwentyTwo.slug, blogTwentyThree.slug, blogTwentyFour.slug, blogTwentyFive.slug, blogTwentySix.slug, blogTwentySeven.slug, blogTwentyEight.slug, blogTwentyNine.slug, blogThirty.slug, blogThirtyOne.slug, blogThirtyTwo.slug, blogThirtyThree.slug, blogThirtyFour.slug, blogThirtyFive.slug, ...slugs.map(({ slug }) => slug)])].map((slug) => ({ slug }));
  } catch (error) {
    console.error("[blog detail] Could not load article slugs:", error);
    return [{ slug: blogOne.slug }, { slug: blogTwo.slug }, { slug: blogThree.slug }, { slug: blogFour.slug }, { slug: blogFive.slug }, { slug: blogSix.slug }, { slug: blogSeven.slug }, { slug: blogEight.slug }, { slug: blogNine.slug }, { slug: blogTen.slug }, { slug: blogEleven.slug }, { slug: blogTwelve.slug }, { slug: blogThirteen.slug }, { slug: blogFourteen.slug }, { slug: blogFifteen.slug }, { slug: blogSixteen.slug }, { slug: blogSeventeen.slug }, { slug: blogEighteen.slug }, { slug: blogNineteen.slug }, { slug: blogTwenty.slug }, { slug: blogTwentyOne.slug }, { slug: blogTwentyTwo.slug }, { slug: blogTwentyThree.slug }, { slug: blogTwentyFour.slug }, { slug: blogTwentyFive.slug }, { slug: blogTwentySix.slug }, { slug: blogTwentySeven.slug }, { slug: blogTwentyEight.slug }, { slug: blogTwentyNine.slug }, { slug: blogThirty.slug }, { slug: blogThirtyOne.slug }, { slug: blogThirtyTwo.slug }, { slug: blogThirtyThree.slug }, { slug: blogThirtyFour.slug }, { slug: blogThirtyFive.slug }];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found", robots: { index: false, follow: true } };

  const titleOverrides: Record<string, string> = {
    "ev-charging-station-installation-cost-india-ac-vs-dc": "EV Charger Installation Cost in India: AC vs DC | MyEVStation",
    "ev-charging-station-investment-cost-india": "EV Charging Station Cost in India: Setup & Investment Guide",
    "ev-charging-station-franchise-india-costs-partnerships": "EV Charging Station Franchise in India: Costs & Models",
    "ev-charging-station-business-model-investment-revenue-roi": "EV Charging Station Business Model in India: Investment & ROI",
    "ev-charging-stations-at-petrol-pumps-in-india": "EV Charging at Petrol Pumps in India: Setup & Business Model",
    "ev-charging-station-for-office-buildings-india": "EV Charging for Offices in India: Setup, Costs & Workplace Guide",
  };
  const descriptionOverrides: Record<string, string> = {
    "ev-charging-station-investment-cost-india": "Planning an EV charging station in India? Review charger prices, electrical upgrades, installation, civil work, software and working capital. Get a site-specific cost assessment before investing.",
    "ev-charging-station-franchise-india-costs-partnerships": "Compare EV charging franchise, dealership and site-partner models in India. Understand investment components, site requirements, revenue sharing and questions to ask before signing.",
    "ev-charging-station-business-model-investment-revenue-roi": "Compare EV charging station business models in India for investors and site owners. Understand equipment investment, charging revenue, operating costs and site-specific ROI assumptions.",
    "ev-charging-stations-at-petrol-pumps-in-india": "Explore EV charging at petrol pumps in India. Review site layout, electrical capacity, AC and DC charger options, safety, investment factors and operator partnership models.",
    "ev-charging-station-for-office-buildings-india": "Plan workplace EV charging in India. Assess employee and visitor demand, parking, electrical load, installation costs and operator models for offices and coworking spaces.",
  };
  const title = fitMetaTitle(titleOverrides[slug] || article.seo?.metaTitle || article.title);
  const description = fitMetaDescription(descriptionOverrides[slug] || article.seo?.metaDescription || article.excerpt || `Read ${article.title} — practical EV charging station guidance from MyEVStation.`);
  const imageSource = article.seo?.ogImage ?? article.coverImage;
  const imageUrl = imageSource?.asset?._ref
    ? urlFor(imageSource).width(1200).height(630).fit("crop").auto("format").url()
    : undefined;
  const socialImageUrl = imageUrl || "/myevstation-hero-banner.jpeg";
  const canonical = `/blogs/blog/${article.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.author ? { authors: [article.author] } : {}),
      images: [{ url: socialImageUrl, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImageUrl],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const imageUrl = article.coverImage?.asset?._ref
    ? urlFor(article.coverImage).width(1400).height(800).fit("max").auto("format").url()
    : undefined;
  const articleUrl = `${SITE.url}/blogs/blog/${article.slug}`;
  const isCommercialPropertyGuide = /mall|office|coworking|government|public-sector/.test(`${article.title} ${article.slug}`.toLowerCase());
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE.url}/blogs` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.slug === "ev-charging-station-investment-cost-india"
      ? "Understand EV charging station investment in India, including AC/DC chargers, electrical upgrades, installation, software and operating costs. Compare project costs before requesting a site assessment."
      : article.slug === "ev-charging-station-franchise-india-costs-partnerships"
        ? "Explore EV charging station franchise costs in India. Compare franchise, dealership and operator models, site requirements, revenue sharing and application checks before investing."
        : article.seo?.metaDescription || article.excerpt || article.title,
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.author ? { author: { "@type": article.author.toLowerCase().includes("team") ? "Organization" : "Person", name: article.author, ...(article.author.toLowerCase().includes("team") ? { url: SITE.url } : {}) } } : {}),
    publisher: { "@type": "Organization", name: "MyEVStation", url: SITE.url },
    ...(imageUrl ? { image: [imageUrl] } : {}),
  };

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-ink/60">
          <Link href="/" className="hover:text-mission">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blogs" className="hover:text-mission">Blogs</Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-ink">{article.title}</span>
        </nav>

        <article>
          <header>
            {article.categories?.length ? (
              <div className="mb-4 flex flex-wrap gap-2">
                {article.categories.map((category) => (
                  <span key={category} className="rounded-full bg-mission-soft px-3 py-1 text-xs font-bold text-mission">{category}</span>
                ))}
              </div>
            ) : null}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">{article.title}</h1>
            {article.excerpt && <p className="mt-5 text-lg leading-8 text-ink/70">{article.excerpt}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/55">
              {article.author && <span>By {article.author}</span>}
              {article.publishedAt && (
                <time dateTime={article.publishedAt}>
                  Published {new Date(article.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </time>
              )}
            </div>
          </header>

          {imageUrl && (
            <figure className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt={article.title} className="max-h-[520px] w-full object-cover" fetchPriority="high" />
            </figure>
          )}

          {isCommercialPropertyGuide && (
            <aside className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#dce8df] bg-[#f4f8f4] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#173d2e]">Planning EV charging for a commercial property?</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#53665a]">Share your city, property type, parking capacity and available electrical details. MyEVStation can review the information and discuss a site-specific assessment.</p>
              </div>
              <a href={whatsappHref(`Hello MyEVStation, I am enquiring about EV charging for a commercial property after reading the ${article.slug} guide. Please help me assess my site.`)} data-cta-location="article_commercial_property_assessment" data-cta-audience="commercial_property" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0b5a42] px-5 py-3 text-sm font-bold text-white hover:bg-[#084b37]">Discuss on WhatsApp</a>
            </aside>
          )}

          <div className="prose prose-lg mt-9 max-w-none prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-ink prose-p:leading-8 prose-p:text-ink/80 prose-a:font-semibold prose-a:text-mission prose-strong:text-ink prose-li:text-ink/80 prose-blockquote:border-mission prose-blockquote:text-ink/70">
            {article.body?.length ? (
              <PortableBody value={article.body} />
            ) : (
              <p>This article is being prepared. Please check back soon for the complete guide.</p>
            )}
          </div>

          {article.slug === "ev-charging-station-business-model-investment-revenue-roi" && (
            <aside className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#dce8df] bg-[#f4f8f4] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#173d2e]">Planning an EV charging station investment?</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#53665a]">Use your charger mix, expected sessions and tariff assumptions to build an initial planning estimate. Share your site details for a feasibility discussion; calculator results are not guaranteed returns.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link href="/ev-charging-calculator" className="inline-flex items-center justify-center rounded-lg border border-[#0b5a42] px-4 py-3 text-sm font-bold text-[#0b5a42] hover:bg-white">Open calculator</Link>
                <a href={whatsappHref("Hello MyEVStation, I have read your EV charging station business model and ROI guide. I would like to discuss my investment and site requirements.")} data-cta-location="article_roi_assessment" data-cta-audience="investor" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg bg-[#0b5a42] px-4 py-3 text-sm font-bold text-white hover:bg-[#084b37]">Discuss on WhatsApp</a>
              </div>
            </aside>
          )}

          {(() => {
            const topic = `${article.title} ${article.slug} ${article.categories?.join(" ") ?? ""}`.toLowerCase();
            const links = [
              ...( /societ|resident|housing|apartment|rwa/.test(topic)
                ? [{ href: "/society", label: "EV charging for housing societies" }, { href: "/greater-noida-societies", label: "Greater Noida society solutions" }]
                : []),
              ...( /servicemen|veteran|military|defence/.test(topic)
                ? [{ href: "/ex-servicemen", label: "Opportunities for ex-servicemen" }]
                : []),
              ...( /office|workplace|commercial building|facility manager|corporate campus/.test(topic)
                ? [{ href: "/business-model", label: "Explore commercial EV charging models" }, { href: "/technology", label: "Review charger technology and operations" }, { href: "/ev-charging-calculator", label: "Estimate your charging project" }]
                : []),
              ...( /mainten|service|uptime|repair|preventive|safety inspection/.test(topic)
                ? [{ href: "/technology", label: "Review charger technology and operations" }, { href: "/faq", label: "Read EV charging FAQs" }, { href: "/contact", label: "Discuss maintenance and support" }]
                : []),
              ...( /landowner|property|petrol|highway|hotel|resort|warehouse|logistic|without[- ]land|no[- ]land|host.site|property.owner/.test(topic)
                ? [{ href: "/with-land", label: "Partner with a suitable property" }, { href: "/without-land", label: "Explore options without owning land" }]
                : []),
              ...( /franchise/.test(topic)
                ? [{ href: "/without-land", label: "Explore an EV charging business without owning land" }, { href: "/with-land", label: "Partner with a property for EV charging" }, { href: "/ex-servicemen", label: "Explore ex-servicemen opportunities" }]
                : []),
              ...( /invest|business|cost|roi|calculator|franchise|channel partner/.test(topic)
                ? [
                    { href: "/ev-charging-calculator", label: "Estimate your EV charging plan" },
                    ...(article.slug !== "ev-charging-station-business-model-investment-revenue-roi"
                      ? [{ href: "/blogs/blog/ev-charging-station-business-model-investment-revenue-roi", label: "Understand EV charging revenue and ROI" }]
                      : []),
                    { href: "/business-model", label: "Compare business models" },
                    { href: "/with-land", label: "Host a charging station at your property" },
                    { href: "/without-land", label: "Explore options without owning land" },
                  ]
                : []),
              { href: "/contact", label: "Discuss your site or partnership" },
            ].filter((link, index, all) => all.findIndex((item) => item.href === link.href) === index).slice(0, 5);

            return (
              <nav aria-label="Related MyEVStation resources" className="mt-10 rounded-2xl border border-line bg-white p-6">
                <h2 className="text-xl font-extrabold text-ink">Explore related MyEVStation resources</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">Continue with a relevant guide or take the next step for your charging project.</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="font-semibold text-mission underline-offset-4 hover:underline">{link.label} →</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })()}
        </article>

        <aside className="mt-14 rounded-2xl bg-[#0b5a42] p-6 text-white sm:p-8">
          {/\bfranchise\b/i.test(`${article.title} ${article.slug}`) ? (
            <>
              <h2 className="text-2xl font-extrabold">Compare your EV charging franchise or partnership options</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
                Tell MyEVStation whether you are an investor, property owner or aspiring operator. We can review your city, site access, available power and preferred investment model before discussing a suitable proposal. Commercial terms and returns are site-specific and are not guaranteed.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappHref("Hello MyEVStation, I am enquiring about EV charging franchise and partnership options after reading your guide. Please share the next steps.")} data-cta-location="article_franchise_partnership" data-cta-audience="franchise_partner" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0b5a42] hover:bg-cream">Discuss on WhatsApp</a>
                <Link href="/without-land" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Explore without land</Link>
                <Link href="/ev-charging-calculator" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Estimate investment</Link>
              </div>
            </>
          ) : (/investment|revenue|roi|business-model/.test(`${article.title} ${article.slug}`.toLowerCase()) ? (
            <>
              <h2 className="text-2xl font-extrabold">Assess your EV charging station investment before you commit</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
                Share your city, site type, parking access, available electrical load and investment preference. MyEVStation can review the information and discuss a site-specific feasibility assessment and itemised proposal. Costs, utilisation, revenue and payback depend on the site and are not guaranteed.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappHref(article.slug === "ev-charging-station-investment-cost-india" ? "Hello MyEVStation, I am enquiring about EV charging station setup cost and investment in India. Please help me understand the cost for my site." : "Hello MyEVStation, I am enquiring about EV charging station investment, business models and ROI. Please help me assess my requirements.")} data-cta-location="article_investment_assessment" data-cta-audience="investor" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0b5a42] hover:bg-cream">Discuss on WhatsApp</a>
                <Link href="/ev-charging-calculator" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Estimate your project</Link>
                <Link href="/business-model" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Compare business models</Link>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold">Planning an EV charging station?</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
                Explore MyEVStation’s business models, review indicative investment assumptions and check your site’s suitability before making a decision.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/ev-charging-calculator" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0b5a42] hover:bg-cream">Open calculator</Link>
                <a href={whatsappHref(`Hello MyEVStation, I am enquiring about EV charging after reading the ${article.title} guide. Please guide me on site suitability and next steps.`)} data-cta-location="article_general_enquiry" data-cta-audience="prospective_customer" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Discuss on WhatsApp</a>
                <Link href="/blogs" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">All blogs</Link>
              </div>
            </>
          ))}
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
