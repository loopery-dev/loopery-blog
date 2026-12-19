// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// sitemap/canonical/OG/RSS가 전부 이 값을 기준으로 절대 URL을 만든다.
	// 커스텀 도메인을 연결하면 이 값도 같이 바꿔야 한다.
	site: 'https://loopery.dev',
	// output stays 'static' (the default): every page is still prerendered at
	// build time except src/pages/api/views/[slug].ts, which opts out via
	// `export const prerender = false` to run as a Vercel serverless function
	// (needed for the live view counter). The adapter is what makes that
	// per-route opt-out possible.
	//
	// NOTE: Astro/Vercel middleware does NOT run in front of prerendered
	// static pages (Vercel serves those straight from the filesystem and
	// never invokes the render function or edge middleware) — confirmed
	// against Astro's own docs. So the language auto-redirect is implemented
	// client-side instead (see the inline script in BaseHead.astro), not via
	// src/middleware.ts.
	adapter: vercel(),
	// 카테고리를 기술(tech)·재테크(finance) 2단계 구조로 개편했다(2026-12).
	// 예전 1단계 카테고리 URL(그 전의 physical-ai 포함)이 깨지지 않게 새 URL로 넘긴다.
	// 매핑 표는 src/categories.ts의 LEGACY_CATEGORY_REDIRECTS와 같다.
	//
	// 주의: 어댑터가 만드는 Vercel 라우트는 `^/blog/category/ai-automation$`처럼
	// 트레일링 슬래시가 없는 완전 일치 정규식이다(키에 슬래시를 붙여도 Astro가
	// 떼어낸다). 그런데 예전 sitemap과 CategoryBadge가 쓰던 정식 형태는 슬래시가
	// 붙은 쪽이다. Vercel의 슬래시 정규화에 기대지 않기 위해
	// public/(en/)blog/category/<구 슬러그>/index.html 에 정적 폴백을 함께 두었다
	// (리다이렉트 라우트가 filesystem 핸들러보다 먼저 평가되므로 충돌 없음).
	// 카테고리 슬러그를 또 바꾸면 세 곳을 같이 손볼 것.
	redirects: {
		'/blog/category/ai-automation': '/blog/category/tech/ai/',
		'/en/blog/category/ai-automation': '/en/blog/category/tech/ai/',
		'/blog/category/algo-trading': '/blog/category/tech/sw-engineering/',
		'/en/blog/category/algo-trading': '/en/blog/category/tech/sw-engineering/',
		'/blog/category/publishing-pipeline': '/blog/category/tech/sw-engineering/',
		'/en/blog/category/publishing-pipeline': '/en/blog/category/tech/sw-engineering/',
		'/blog/category/tech-investing': '/blog/category/tech/',
		'/en/blog/category/tech-investing': '/en/blog/category/tech/',
		'/blog/category/physical-ai': '/blog/category/tech/',
		'/en/blog/category/physical-ai': '/en/blog/category/tech/',
		'/blog/category/personal-finance': '/blog/category/finance/',
		'/en/blog/category/personal-finance': '/en/blog/category/finance/',
		'/blog/category/tech/autonomous-driving': '/blog/category/tech/ai/',
		'/en/blog/category/tech/autonomous-driving': '/en/blog/category/tech/ai/',
	},
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
