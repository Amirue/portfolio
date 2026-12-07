// Services — V8: Full Stack first, WordPress as enterprise specialty.
// Slugs kept stable so existing /services/* URLs don't break.

export interface Offering {
  title: string;
  desc: string;
}

export interface Service {
  slug: string;
  n: string;
  title: string;
  tagline: string;
  chips: string[];
  workType: string;
  offerings: Offering[];
}

export const services: Service[] = [
  {
    slug: 'ai-integration',
    n: '01',
    title: 'Full-Stack Web Development',
    tagline: 'From database to interface — production apps, not mockups.',
    chips: ['React', 'TypeScript', 'Node.js', 'Laravel', 'PostgreSQL'],
    workType: 'ai',
    offerings: [
      {
        title: 'Custom web apps',
        desc: 'React + TypeScript frontends backed by Node.js or Laravel APIs — registration, dashboards, admin workflows.',
      },
      {
        title: 'REST APIs & integrations',
        desc: 'Auth, roles, payments via Stripe, email via SendGrid and third-party services wired cleanly.',
      },
      {
        title: 'PostgreSQL & MySQL',
        desc: 'Schema design, queries and reporting for real operational data — 6,000+ check-ins, 18,000+ learners.',
      },
      {
        title: 'Event ops systems',
        desc: 'QR check-in straight to on-site printers — badge time cut from ~8s to under 2s per attendee.',
      },
      {
        title: 'AI-assisted delivery',
        desc: 'Replit and OpenCode workflows with agents, guardrails and a clearly defined job — faster without slop.',
      },
      {
        title: 'Deploy, test & handover',
        desc: 'Git version control, hosting setup, testing and validation before anything reaches production.',
      },
    ],
  },
  {
    slug: 'wordpress-development',
    n: '02',
    title: 'WordPress & Enterprise Sites',
    tagline: '20+ sites that hold up under real traffic and client teams.',
    chips: ['WordPress', 'Breakdance', 'Elementor Pro', 'Divi', 'PHP', 'MySQL'],
    workType: 'wordpress',
    offerings: [
      {
        title: 'Custom themes & page builds',
        desc: 'Bespoke WordPress themes and page-builder builds (Breakdance, Elementor Pro, Divi) matched to your brand — not a one-size template.',
      },
      {
        title: 'Client sites & ongoing care',
        desc: 'Building, updating and maintaining business and enterprise WordPress sites, with regular client reporting.',
      },
      {
        title: 'WooCommerce & integrations',
        desc: 'Stores and third-party integrations — payments with Stripe, email with SendGrid — wired cleanly into your stack.',
      },
      {
        title: 'Core Web Vitals & speed',
        desc: 'Audits and fixes that push LCP, CLS and INP into the green.',
      },
      {
        title: 'Hosting, DNS & security',
        desc: 'cPanel, WHM and Cloudflare setup — DNS, SSL and email delivery handled end to end.',
      },
      {
        title: 'Migrations & maintenance',
        desc: 'Safe moves off legacy hosts and page builders, plus long-term upkeep.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    n: '03',
    title: 'UI/UX Design',
    tagline: 'Interfaces that are easy to use, look clean, and work on every screen.',
    chips: ['Figma', 'Affinity', 'Photoshop', 'Illustrator'],
    workType: 'uiux',
    offerings: [
      {
        title: 'Design systems in Figma',
        desc: 'Tokens, components and docs so the whole team ships consistent UI.',
      },
      {
        title: 'Wireframes & prototypes',
        desc: 'Clickable flows to test the idea before a line of code is written.',
      },
      {
        title: 'Responsive layouts',
        desc: 'Mobile-first layouts that hold together on every screen size.',
      },
      {
        title: 'UX laws',
        desc: 'Applying the classics — Fitts, Hick, Jakob, Miller — so flows feel obvious instead of confusing.',
      },
      {
        title: 'Brand & print assets',
        desc: 'Logo marks, brand collateral and image work in Affinity, Photoshop and Illustrator.',
      },
      {
        title: 'Video & social edits',
        desc: 'Short-form edits for launches and campaigns in Premiere Pro and CapCut.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
