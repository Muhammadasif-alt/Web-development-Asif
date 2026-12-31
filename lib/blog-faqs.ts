/**
 * FAQs for blog articles that do not carry their own `faqs` in blog-data.
 * Every article must show an FAQ block, and the FAQPage schema is built
 * from exactly the questions rendered on the page (see app/blog/[slug]).
 */
export const BLOG_FAQS: Record<string, { q: string; a: string }[]> = {
  "deploy-ai-built-website-app": [
    { q: "Can you deploy a website I built with ChatGPT or Claude?", a: "Yes — this is now one of my most common jobs. I review the code for production problems, choose hosting that matches how it is built, connect the domain and SSL, and get it live properly." },
    { q: "Why does my AI-built site work locally but break online?", a: "Usually environment settings, database connections, file paths or missing build steps. Local setups hide those problems; production does not. A short review before launch finds them." },
    { q: "What hosting does an AI-built project need?", a: "It depends what was built: static sites host almost anywhere, Next.js and Node apps need a platform like Vercel or a server, and PHP/Laravel needs PHP hosting with a database. Matching hosting to the stack is step one." },
    { q: "How much does deployment help cost?", a: "After a quick look at the project you get a fixed quote within 24 hours — scope and price written down before any work starts." },
  ],
  "website-down-domain-hosting-expired": [
    { q: "My domain expired — is my website gone forever?", a: "Usually not. Domains have a grace and redemption period, and most hosts keep backups for a while. The sooner you act, the better the chances of a full recovery." },
    { q: "Can you restore a site after hosting expired?", a: "In most cases yes, from host backups, your own backups, or archived copies. Send me the domain and what happened and I will tell you honestly what can be recovered." },
    { q: "How do I stop this happening again?", a: "Turn on auto-renew for the domain and hosting, keep payment details current, and run automated off-site backups so an expiry is an inconvenience, not a disaster." },
    { q: "How fast can you start a rescue?", a: "Rescue work is prioritised: an honest diagnosis and a fixed quote within 24 hours, and most restores finished within a few days of approval." },
  ],
  "wordpress-503-error-plugin-fix": [
    { q: "What causes a WordPress 503 error after a plugin update?", a: "Usually a plugin conflict, a PHP version mismatch, or the server running out of resources during the update. The error log tells us which one." },
    { q: "Can I fix a 503 error myself?", a: "If you have hosting or FTP access you can rename the suspect plugin folder to deactivate it. If that sounds risky, send me the details — a wrong move can make recovery harder." },
    { q: "Will fixing the error lose my content?", a: "A careful fix does not touch your content. I back up first, then disable or roll back the cause and verify the site before handing it back." },
    { q: "How do I prevent plugin update errors?", a: "Back up before updates, update one plugin at a time on important sites, and keep PHP and WordPress versions compatible. A maintenance plan handles all of that monthly." },
  ],
  "local-seo-guide-service-businesses": [
    { q: "What is local SEO for a service business?", a: "It is how your business shows up when nearby customers search — Google Business Profile, service and location pages, reviews, and a fast website that turns those searches into calls and quote requests." },
    { q: "How long does local SEO take to work?", a: "Profile and technical fixes can show in weeks; steady ranking and enquiry growth usually takes 3–6 months of consistent work. Anyone promising instant results is not being honest." },
    { q: "Do I need a page for every town I serve?", a: "You need real pages for the areas that matter, with genuine local content and services — not thin copy-paste doorway pages, which Google ignores or penalises." },
    { q: "Can you set up local SEO for my business?", a: "Yes — audit first, then profile, pages, schema and tracking, with plain-language reporting on impressions, clicks and enquiries." },
  ],
  "real-estate-website-lead-generation": [
    { q: "What does a real estate website need to generate leads?", a: "Fast property search, clear listing pages, valuation and enquiry forms that are easy on mobile, local area pages, and follow-up that replies before competitors do." },
    { q: "Should listings come from an MLS or IDX feed?", a: "If your market offers one, a feed keeps listings current automatically. Smaller agencies often do better with hand-picked listings presented really well. It depends on your volume." },
    { q: "How fast should I reply to a property enquiry?", a: "Minutes, not hours — the first agent to reply usually wins the conversation. AI follow-up automation can send the instant first reply while your team picks it up." },
    { q: "Can you build or rebuild our agency website?", a: "Yes. Fixed quote after a short call about your listings, areas and how enquiries should reach your team." },
  ],
  "laravel-vs-wordpress-custom-web-app": [
    { q: "When is Laravel better than WordPress?", a: "When the product needs real logic: user accounts with roles, dashboards, payments, bookings, document delivery or custom workflows. WordPress fights you on those; Laravel is built for them." },
    { q: "When is WordPress the right choice?", a: "Content-led business sites, blogs and stores where you need to edit pages and products yourself. It is faster and cheaper to launch and easy to maintain." },
    { q: "Can a Laravel app and WordPress site work together?", a: "Yes — many businesses run WordPress for marketing pages and a Laravel or Next.js app for the product, connected by links or an API." },
    { q: "Which one will you recommend for my project?", a: "Whichever fits the job, not whichever I prefer. After a short call you get a written scope with the stack explained in plain language." },
  ],
  "how-to-build-business-website-usa": [
    { q: "What does a US business website need first?", a: "Clear services, the areas you cover, proof you are real, and one obvious way to contact you on every page — then speed, local SEO and tracking built in from day one." },
    { q: "How long does a business website take to build?", a: "Typically 1–3 weeks for a business site once content and scope are agreed. You see progress on a live preview link throughout." },
    { q: "Do I need to be in the same country as my developer?", a: "No. I work 100% remote with US businesses, reply within 24 hours, and schedule calls around your timezone." },
    { q: "What will my website cost?", a: "Every project gets a fixed quote after a quick chat — scope, timeline and price written down before work starts, so there are no surprises." },
  ],
  "best-website-design-small-business-australia": [
    { q: "What makes a small business website work in Australia?", a: "Fast mobile pages, clear services and service areas, local search visibility, and contact options Australians actually use — tap-to-call, forms and clear pricing signals." },
    { q: "How much should a small business website cost?", a: "It depends on pages and features. What matters is a fixed quote up front and a site built to generate enquiries, not just to look nice." },
    { q: "Can you work with Australian businesses remotely?", a: "Yes — I already work with clients in Australia, the US, UK, UAE and Pakistan, with replies within 24 hours." },
    { q: "Will I be able to update the site myself?", a: "If you want that, I build on WordPress or Shopify and hand it over cleanly. If you prefer, a maintenance plan means I handle updates for you." },
  ],
  "nextjs-vs-wordpress-business-websites": [
    { q: "Is Next.js better than WordPress for a business website?", a: "For speed, custom features and app-like experiences, yes. For easy content editing by non-developers, WordPress still wins. The right answer depends on who updates the site and what it must do." },
    { q: "Which is better for SEO?", a: "Both can rank well. Next.js gives cleaner performance and structure; WordPress gives mature SEO tooling. Technical setup and content matter more than the platform." },
    { q: "Can I move from WordPress to Next.js without losing rankings?", a: "Yes, with URL mapping, redirects, metadata and schema carried across carefully. Migrations done properly keep your search visibility." },
    { q: "What do you build most business sites on?", a: "WordPress when the client edits content, Next.js or Laravel when the site is really a product. I recommend per project, honestly." },
  ],
  "why-your-business-needs-a-website-in-2026": [
    { q: "Is a Facebook or Instagram page enough instead of a website?", a: "Social profiles help, but you do not own them and they do not show up for most Google searches. A website is the one place you control the message, the enquiries and the data." },
    { q: "What does a website actually do for a small business?", a: "It answers the questions customers ask before calling, shows up in search, collects enquiries while you sleep, and makes your business look established next to competitors." },
    { q: "How much does a starter business website cost?", a: "Less than most owners expect when the scope is clear. You get a fixed quote after a short call — and budgets can start from a few hundred dollars for a focused site." },
    { q: "How fast can my business get online?", a: "A focused business site is usually live in 1–3 weeks once scope and content are agreed." },
  ],
  "make-wordpress-load-under-one-second": [
    { q: "Why is my WordPress site slow?", a: "Usually oversized images, too many plugins, cheap hosting, no caching, and page builders loading code the page does not need. An audit shows exactly which ones apply to you." },
    { q: "Can every WordPress site load in under a second?", a: "Not every one — heavy stores and complex pages have limits — but most business sites can get dramatically faster with image, caching and code tuning." },
    { q: "Does speed really affect Google rankings?", a: "Yes. Core Web Vitals are a ranking factor, and slow pages lose visitors before they ever enquire. Speed is both an SEO and a sales issue." },
    { q: "Can you speed up my existing WordPress site?", a: "Yes. I audit first, fix the biggest causes, and show you before-and-after numbers. Fixed quote within 24 hours." },
  ],
  "shopify-vs-woocommerce": [
    { q: "Which is better, Shopify or WooCommerce?", a: "Shopify is simpler and managed; WooCommerce is more flexible and you own everything. Catalogue size, custom features and who maintains the store decide it." },
    { q: "Which is cheaper to run?", a: "Shopify has a predictable monthly fee plus apps. WooCommerce software is free but you pay for hosting, some extensions and maintenance. Total cost is often closer than people think." },
    { q: "Can I move my store from one to the other?", a: "Yes — products, customers and orders can be migrated with redirects so search rankings survive the move." },
    { q: "Which do you build stores on?", a: "Both. I recommend based on your catalogue, budget and how hands-on you want to be, then build the store properly either way." },
  ],
  "technical-seo-checklist-new-website": [
    { q: "What technical SEO does a new website need at launch?", a: "Indexable pages, clean URLs, unique titles and meta descriptions, canonicals, a sitemap, robots rules, schema, fast mobile pages and Search Console connected from day one." },
    { q: "Why is my new website not showing on Google?", a: "Common causes: indexing blocked in settings, no sitemap submitted, thin or duplicate pages, or simply not enough time. A technical audit finds which one it is." },
    { q: "Do I need schema markup on a small site?", a: "Yes — business, service and FAQ schema helps Google understand your pages and can earn richer search results. It is part of every site I build." },
    { q: "Can you audit my site's technical SEO?", a: "Yes. You get a prioritised fix list in plain language, and I can implement the fixes or hand them to your developer." },
  ],
  "why-i-build-with-nextjs": [
    { q: "Why do you build with Next.js?", a: "Speed, clean structure, strong SEO control and a path from marketing site to full product — logins, dashboards and payments — without rebuilding later." },
    { q: "When do you not use Next.js?", a: "When the client needs to edit everything themselves or runs a standard store — then WordPress or Shopify is the honest recommendation." },
    { q: "Is a Next.js site harder to maintain?", a: "It needs a developer for changes, which is exactly what my maintenance plans cover. In return you get performance and flexibility template sites cannot match." },
    { q: "Can my current site be rebuilt in Next.js?", a: "Yes, with content, URLs and rankings carried across carefully. Send me the current site and I will scope it honestly." },
  ],
  "fix-common-contact-form-problems": [
    { q: "Why are my contact form submissions not arriving?", a: "Usually email deliverability: the site sends mail that spam filters reject, or the form was never connected properly. Proper SMTP or a direct mail setup fixes most cases." },
    { q: "How do I test whether my form works?", a: "Submit it yourself with a real email address and check inbox and spam. If nothing arrives, the form is losing you enquiries right now." },
    { q: "Should form submissions also go to WhatsApp?", a: "For many local businesses, yes — WhatsApp gets faster replies than email. My Start a project form sends the full request to WhatsApp or email with one tap." },
    { q: "Can you fix my website's contact form?", a: "Yes — diagnosis and a fixed quote within 24 hours, including deliverability checks so messages actually land." },
  ],
  "core-web-vitals-for-non-developers": [
    { q: "What are Core Web Vitals in plain language?", a: "Google's measures of how fast your page shows content, how quickly it responds to taps, and whether things jump around while loading. Together they describe whether your site feels fast." },
    { q: "Do Core Web Vitals affect my Google ranking?", a: "Yes, they are part of Google's page experience signals — and slow, jumpy pages also lose customers directly, ranking or not." },
    { q: "How do I check my site's scores?", a: "Google PageSpeed Insights gives a free report for any page. If the numbers are red, the fixes are usually images, caching, fonts and heavy scripts." },
    { q: "Can you improve my Core Web Vitals?", a: "Yes. I audit, fix the biggest causes first, and show before-and-after results. Speed work is built into every site I launch." },
  ],
  "how-much-should-a-website-cost": [
    { q: "How much should a small business website cost?", a: "A focused business site can start from a few hundred dollars; stores and custom platforms cost more because there is more to build. What matters is a fixed quote tied to a written scope." },
    { q: "Why do website quotes vary so much?", a: "Scope, custom design versus templates, copywriting, integrations and who does the work. Comparing quotes only makes sense when the scope is written down." },
    { q: "Do you offer fixed quotes?", a: "Yes — every project. Scope, timeline and price agreed before work starts, so the number you approve is the number you pay." },
    { q: "What ongoing costs should I budget for?", a: "Domain, hosting, and maintenance for updates, backups and security. I explain all of them up front so there are no surprise renewals." },
  ],
  "signs-your-website-needs-a-redesign": [
    { q: "How do I know my website needs a redesign?", a: "It looks dated next to competitors, loads slowly, is painful on mobile, cannot be updated, or simply does not produce enquiries. Two or more of those means it is costing you work." },
    { q: "Can I redesign without losing Google rankings?", a: "Yes, if URLs, redirects, metadata and content are carried across properly. A careless redesign loses rankings; a planned one keeps and grows them." },
    { q: "How long does a redesign take?", a: "A business site redesign is typically 2–4 weeks depending on pages and features, with progress visible on a preview link." },
    { q: "Should I redesign or start again?", a: "It depends on the platform and how broken the foundation is. Send me the site and I will give you an honest answer before quoting anything." },
  ],
};
