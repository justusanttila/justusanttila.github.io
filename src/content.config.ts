// The site's text, one YAML file per page, service, landing page and video
// category. The file name is the entry's id.
//
//   site.yaml              business details and the navigation
//   home.yaml              the home page
//   pages/<page>.yaml      /tyot, /palvelut (with FAQ and process), /minusta,
//                          /yhteystiedot (with the contact form)
//   services/<id>.yaml     services and prices; <id> is the /palvelut#anchor
//   landings/<slug>.yaml   shareable landing pages at /<slug>
//   videos/<id>.yaml       video categories on /tyot, with their videos
//
// A build fails when an entry doesn't match its schema below.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A collection of one file, whose id is the file name.
const single = <S extends z.ZodTypeAny>(file: string, schema: S, base = './src/content') =>
  defineCollection({ loader: glob({ pattern: file, base }), schema });

const point = z.object({ title: z.string(), text: z.string() });
const link = z.object({ href: z.string(), label: z.string() });
const pageMeta = { pageTitle: z.string(), metaDescription: z.string() };

const site = single(
  'site.yaml',
  z.object({
    siteName: z.string(),
    siteUrl: z.string(),
    email: z.string(),
    city: z.string(),
    postalCode: z.string(),
    businessId: z.string(),
    youtubeUrl: z.string(),
    instagramUrl: z.string(),
    nav: z.object({
      links: z.array(link),
      cta: link,
      menuAriaLabel: z.string(),
      skipLink: z.string(),
    }),
  }),
);

const home = single(
  'home.yaml',
  z.object({
    ...pageMeta,
    eyebrow: z.string(),
    heroTitle: z.string(),
    heroText: z.string(),
    heroShowreelCta: z.string(),
    heroWorkCta: z.string(),
    heroContactCta: z.string(),
    clientsHeading: z.string(),
    workHeading: z.string(),
    workText: z.string(),
    workCta: z.string(),
    servicesHeading: z.string(),
    servicesCta: z.string(),
    whyHeading: z.string(),
    whyText: z.string(),
    whyPoints: z.array(point),
    testimonialsHeading: z.string(),
    ctaHeading: z.string(),
    ctaText: z.string(),
    ctaButton: z.string(),
    // The "Katso showreel" button. Empty id: the button links to /tyot.
    showreel: z.object({ platform: z.enum(['youtube', 'vimeo']), id: z.string().default('') }),
    // Names in the strip under the hero.
    clients: z.array(z.string()),
    // The section is hidden while the list is empty.
    testimonials: z
      .array(z.object({ quote: z.string(), name: z.string(), role: z.string().optional() }))
      .default([]),
  }),
);

const tyot = single(
  'tyot.yaml',
  z.object({
    ...pageMeta,
    heading: z.string(),
    intro: z.string(),
    allLabel: z.string(),
    archiveHeading: z.string(),
    archiveText: z.string(),
  }),
  './src/content/pages',
);

const palvelut = single(
  'palvelut.yaml',
  z.object({
    ...pageMeta,
    heading: z.string(),
    intro: z.string(),
    faqHeading: z.string(),
    ctaButton: z.string(),
    // Also on the home page and the landing pages.
    process: z.object({ heading: z.string(), steps: z.array(point) }),
    // Also on the landing pages.
    faq: z.array(z.object({ question: z.string(), answer: z.string() })),
  }),
  './src/content/pages',
);

const minusta = single(
  'minusta.yaml',
  z.object({
    ...pageMeta,
    heading: z.string(),
    lead: z.string(),
    paragraphs: z.array(z.string()),
    // Behind-the-scenes photos, e.g. src: /img/kuvat/kuvaus-1.jpg. Hidden while empty.
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
  }),
  './src/content/pages',
);

const yhteystiedot = single(
  'yhteystiedot.yaml',
  z.object({
    ...pageMeta,
    heading: z.string(),
    intro: z.string(),
    tips: z.array(z.string()),
    tipsHeading: z.string(),
    formSubmit: z.string(),
    formSuccess: z.string(),
    formError: z.string(),
    labels: z.object({ name: z.string(), email: z.string(), service: z.string(), message: z.string() }),
    // value: a service id from src/content/services/ (or '' / muu).
    serviceOptions: z.array(z.object({ value: z.string(), label: z.string() })),
  }),
  './src/content/pages',
);

const services = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/services' }),
  schema: z.object({
    // Place on /palvelut and the home page.
    order: z.number(),
    title: z.string(),
    price: z.string(),
    // One line, on the home page.
    summary: z.string(),
    // On /palvelut.
    description: z.string(),
    includes: z.array(z.string()).default([]),
    // A video category (src/content/videos/) shown as examples.
    workCategory: z.string().optional(),
    // Shown on the home page.
    home: z.boolean().default(false),
    // The "something else?" card, styled apart.
    custom: z.boolean().default(false),
  }),
});

const landings = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/landings' }),
  schema: z.object({
    // Place in the footer's list.
    order: z.number(),
    ...pageMeta,
    eyebrow: z.string(),
    heroTitle: z.string(),
    heroText: z.string(),
    // Service ids (src/content/services/), shown with prices.
    services: z.array(z.string()),
    videosHeading: z.string(),
    // YouTube ids from src/content/videos/, in this order; the first is
    // "Katso esimerkki".
    videos: z.array(z.string()),
    pointsHeading: z.string(),
    points: z.array(point),
    // Preselected option in the contact form.
    formService: z.string(),
    // Background at the top of the page.
    heroVideo: z.string(),
    heroPoster: z.string(),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/videos' }),
  schema: z.object({
    // Place on /tyot.
    order: z.number(),
    // The filter chip.
    label: z.string(),
    // Listed under "Arkisto" on /tyot.
    archive: z.boolean().default(false),
    heading: z.string(),
    intro: z.string(),
    items: z.array(
      z.object({
        // The YouTube id (after watch?v= or youtu.be/).
        id: z.string(),
        title: z.string(),
        description: z.string(),
        // On the home page, lowest number first.
        featured: z.number().optional(),
        // Own thumbnail, e.g. /img/tyot/turun-paiva.jpg.
        poster: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { site, home, tyot, palvelut, minusta, yhteystiedot, services, landings, videos };
