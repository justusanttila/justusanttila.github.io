// Reads the site's text from the content collections (src/content.config.ts).
import { getCollection, getEntry, type CollectionKey } from 'astro:content';

type Single = 'site' | 'home' | 'tyot' | 'palvelut' | 'minusta' | 'yhteystiedot';

const single = async <K extends Single & CollectionKey>(name: K) => {
  const entry = await getEntry(name, name);
  if (!entry) throw new Error(`src/content: ${name} is missing`);
  return entry.data;
};

export const getSite = () => single('site');
export const getHome = () => single('home');
export const getWorkPage = () => single('tyot');
export const getServicesPage = () => single('palvelut');
export const getAboutPage = () => single('minusta');
export const getContactPage = () => single('yhteystiedot');

const byOrder = <T extends { id: string; data: { order: number } }>(list: T[]) =>
  list.sort((a, b) => a.data.order - b.data.order).map(({ id, data }) => ({ id, ...data }));

export const getServices = async () => byOrder(await getCollection('services'));

export const getLandings = async () =>
  byOrder(await getCollection('landings')).map(({ id, ...rest }) => ({ slug: id, ...rest }));

export const getCategories = async ({ archive = false } = {}) =>
  byOrder(await getCollection('videos')).filter((c) => c.archive === archive);

const allVideos = async () =>
  byOrder(await getCollection('videos')).flatMap((c) =>
    c.items.map((v) => ({ ...v, categoryLabel: c.label })),
  );

/** Videos with a featured number, lowest first. */
export const getFeaturedVideos = async () =>
  (await allVideos())
    .map((v, i) => ({ v, i }))
    .filter(({ v }) => typeof v.featured === 'number')
    .sort((a, b) => a.v.featured! - b.v.featured! || a.i - b.i)
    .map(({ v }) => v);

/** Videos by YouTube id, in the given order. */
export const getVideosById = async (ids: string[]) => {
  const all = await allVideos();
  return ids.map((id) => all.find((v) => v.id === id)).filter((v) => v !== undefined);
};

/** YouTube thumbnail URL. */
export const thumb = (id: string, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`;

const thumbCache = new Map<string, Promise<string>>();

/** The sharpest YouTube thumbnail that exists, checked at build time. */
export const bestThumb = (id: string) => {
  if (!thumbCache.has(id)) {
    thumbCache.set(
      id,
      (async () => {
        for (const size of ['maxresdefault', 'sddefault']) {
          try {
            const res = await fetch(thumb(id, size), { method: 'HEAD' });
            if (res.ok) return thumb(id, size);
          } catch {
            break;
          }
        }
        return thumb(id, 'hqdefault');
      })(),
    );
  }
  return thumbCache.get(id)!;
};

/** Service id → the landing page that sells it (/<slug>), if one does. */
export const getServiceLandings = async () => {
  const map = new Map<string, string>();
  for (const l of await getLandings()) for (const id of l.services) if (!map.has(id)) map.set(id, `/${l.slug}`);
  return map;
};
