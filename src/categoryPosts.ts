// 카테고리 페이지 getStaticPaths용 헬퍼. 언어별 컬렉션에서 공개 글을 읽어
// category/subcategory 조합을 검사한 뒤 최신순으로 돌려준다.
import { getCollection } from 'astro:content';
import { assertValidCategory, CATEGORIES } from './categories';
import type { Lang } from './i18n/utils';

export async function getCategorizedPosts(lang: Lang) {
	const posts = (await getCollection(lang === 'en' ? 'blogEn' : 'blog'))
		.filter((post) => !post.data.draft)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
	for (const post of posts) {
		assertValidCategory(post.id, post.data.category, post.data.subcategory);
	}
	return posts;
}

export async function categoryStaticPaths(lang: Lang) {
	const posts = await getCategorizedPosts(lang);
	return CATEGORIES.map((category) => ({
		params: { category: category.slug },
		props: {
			category,
			posts: posts.filter((post) => post.data.category === category.slug),
		},
	}));
}

export async function subcategoryStaticPaths(lang: Lang) {
	const posts = await getCategorizedPosts(lang);
	return CATEGORIES.flatMap((category) =>
		category.subcategories.map((subcategory) => ({
			params: { category: category.slug, subcategory: subcategory.slug },
			props: {
				category,
				subcategory,
				posts: posts.filter(
					(post) => post.data.category === category.slug && post.data.subcategory === subcategory.slug,
				),
			},
		})),
	);
}
