// 블로그 포스트 카테고리 정의 (2단계: 카테고리 → 서브카테고리).
//
// - 카테고리(category)는 '기술'·'재테크' 두 개뿐이다.
// - 서브카테고리(subcategory)는 반드시 자기 부모 카테고리 안의 값이어야 한다.
//   (예: category "tech" + subcategory "stocks"는 빌드 에러)
// - 서브카테고리는 선택이다. 어느 서브카테고리에도 딱 맞지 않는 글은 카테고리만
//   달아두면 카테고리 페이지에만 나온다.
//
// 새 서브카테고리를 추가하려면 SUBCATEGORY_SLUGS와 해당 카테고리의 subcategories에
// 함께 추가할 것 (content.config.ts가 두 슬러그 목록을 그대로 참조한다).

import type { Lang } from './i18n/utils';

export const CATEGORY_SLUGS = ['tech', 'finance'] as const;
export const SUBCATEGORY_SLUGS = [
	'ai',
	'autonomous-driving',
	'sw-engineering',
	'stocks',
	'real-estate',
	'asset-management',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];
export type SubcategorySlug = (typeof SUBCATEGORY_SLUGS)[number];

interface Labels {
	label: string;
	icon: string;
	desc: string;
	label_en: string;
	desc_en: string;
}

export interface SubcategoryMeta extends Labels {
	slug: SubcategorySlug;
	parent: CategorySlug;
}

export interface CategoryMeta extends Labels {
	slug: CategorySlug;
	subcategories: SubcategoryMeta[];
}

export const CATEGORIES: CategoryMeta[] = [
	{
		slug: 'tech',
		label: '기술',
		icon: '🛠️',
		desc: 'AI, 자율주행, 그리고 직접 만들며 배운 소프트웨어 엔지니어링을 다룹니다.',
		label_en: 'Tech',
		desc_en: 'AI, autonomous driving, and the software engineering I learn by building things.',
		subcategories: [
			{
				slug: 'ai',
				parent: 'tech',
				label: 'AI',
				icon: '🤖',
				desc: 'AI 에이전트와 엔터프라이즈 AI를 직접 써보고 뜯어본 기록입니다.',
				label_en: 'AI',
				desc_en: 'Hands-on notes and teardowns of AI agents and enterprise AI.',
			},
			{
				slug: 'autonomous-driving',
				parent: 'tech',
				label: '자율주행',
				icon: '🚗',
				desc: '엔드투엔드·추론 중심 자율주행 등 자율주행 기술의 흐름을 정리합니다.',
				label_en: 'Autonomous Driving',
				desc_en: 'End-to-end and reasoning-centric autonomous driving, and where the field is heading.',
			},
			{
				slug: 'sw-engineering',
				parent: 'tech',
				label: 'SW 엔지니어링',
				icon: '⚙️',
				desc: 'Claude Code로 도구를 설계·빌드·배포하며 겪은 아키텍처 결정과 버그를 기록합니다.',
				label_en: 'SW Engineering',
				desc_en: 'Architecture decisions and bugs from designing, building, and shipping tools with Claude Code.',
			},
		],
	},
	{
		slug: 'finance',
		label: '재테크',
		icon: '💰',
		desc: '주식·부동산·자산관리 등 자산을 불리고 지키는 방법을 정리합니다.',
		label_en: 'Personal Finance',
		desc_en: 'Growing and protecting wealth — stocks, real estate, and asset management.',
		subcategories: [
			{
				slug: 'stocks',
				parent: 'finance',
				label: '주식',
				icon: '📈',
				desc: '기업 분석, 시장 이슈, 포트폴리오 회고를 다룹니다.',
				label_en: 'Stocks',
				desc_en: 'Company analysis, market issues, and portfolio reviews.',
			},
			{
				slug: 'real-estate',
				parent: 'finance',
				label: '부동산',
				icon: '🏠',
				desc: '내 집 마련과 부동산 투자를 정리합니다.',
				label_en: 'Real Estate',
				desc_en: 'Buying a home and investing in real estate.',
			},
			{
				slug: 'asset-management',
				parent: 'finance',
				label: '자산관리',
				icon: '🧮',
				desc: '절세 계좌, 자산배분, 환율·금리 같은 경제 흐름까지 돈을 굴리는 큰 그림을 정리합니다.',
				label_en: 'Asset Management',
				desc_en: 'Tax-advantaged accounts, asset allocation, and the macro picture — FX, rates — behind it.',
			},
		],
	},
];

export const SUBCATEGORIES: SubcategoryMeta[] = CATEGORIES.flatMap((c) => c.subcategories);

export function getCategory(slug: string | undefined): CategoryMeta | undefined {
	return CATEGORIES.find((c) => c.slug === slug);
}

export function getSubcategory(slug: string | undefined): SubcategoryMeta | undefined {
	return SUBCATEGORIES.find((s) => s.slug === slug);
}

/** 카테고리(·서브카테고리) 페이지 경로. 항상 트레일링 슬래시로 끝난다. */
export function categoryPath(lang: Lang, category: string, subcategory?: string): string {
	const prefix = lang === 'en' ? '/en' : '';
	return subcategory
		? `${prefix}/blog/category/${category}/${subcategory}/`
		: `${prefix}/blog/category/${category}/`;
}

/**
 * 글의 category/subcategory 조합이 올바른지 확인한다. 카테고리 페이지의
 * getStaticPaths에서 호출하므로, 잘못된 조합은 빌드를 멈춘다.
 * (zod superRefine 대신 여기서 검사하는 이유: 컬렉션 스키마를 z.object 그대로 둬야
 * CollectionEntry 타입 추론과 image() 헬퍼가 문제없이 동작한다.)
 */
export function assertValidCategory(postId: string, category: string, subcategory?: string) {
	if (!subcategory) return;
	const sub = getSubcategory(subcategory);
	if (!sub || sub.parent !== category) {
		const allowed = getCategory(category)?.subcategories.map((s) => s.slug).join(', ');
		throw new Error(
			`[categories] "${postId}": subcategory "${subcategory}"는 category "${category}"에 속하지 않습니다. 가능한 값: ${allowed}`,
		);
	}
}

/**
 * 예전(1단계) 카테고리 슬러그 → 새 경로. astro.config.mjs의 redirects와
 * public/(en/)blog/category/<old>/index.html 정적 폴백이 이 표를 기준으로 만들어졌다.
 * 표를 바꾸면 두 곳도 같이 손볼 것.
 */
export const LEGACY_CATEGORY_REDIRECTS: Record<string, { category: CategorySlug; subcategory?: SubcategorySlug }> = {
	'ai-automation': { category: 'tech', subcategory: 'ai' },
	'algo-trading': { category: 'tech', subcategory: 'sw-engineering' },
	'publishing-pipeline': { category: 'tech', subcategory: 'sw-engineering' },
	'tech-investing': { category: 'tech' },
	'physical-ai': { category: 'tech' },
	'personal-finance': { category: 'finance' },
};
