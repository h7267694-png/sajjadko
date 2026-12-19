import { getCollection } from 'astro:content';
import type { Locale } from '~/utils/site';
import { isLivePage } from '~/utils/pages';

/** الصفحات المنشورة بلغة واحدة (بلا تحقق الأزواج، للقوائم فقط) */
export async function getPages(lang: Locale) {
  return (await getCollection('pages')).filter((e) => isLivePage(e) && e.data.lang === lang);
}
