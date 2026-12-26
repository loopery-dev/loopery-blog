// UI 문구 사전. 새 페이지/컴포넌트에서 문구가 필요해지면 여기에 ko/en 쌍으로 추가한다.
export const UI = {
	ko: {
		siteTitle: 'Looper',
		siteDescription: '원리부터 쌓아가는 지식 기록 — AI·SW·경제를 원리부터 확인해 정리합니다.',
		heroTagline: '원리부터 쌓아가는 지식 기록',
		heroCta: '최신 글 보러가기 →',
		topicsTitle: '이 블로그에서 다루는 것들',
		recentPosts: '최근 글',
		viewAllPosts: '전체 글 보기 →',
		backToAll: '← 전체 글 보기',
		emptyCategory: '아직 이 카테고리에 발행된 글이 없습니다.',
		comments: '댓글',
		switchTo: 'English',
		aboutTitle: 'About',
		lastUpdatedOn: '마지막 수정',
		footerRights: 'Looper. All rights reserved.',
		privacyPolicy: '개인정보처리방침',
	},
	en: {
		siteTitle: 'Looper',
		siteDescription: 'Knowledge built from first principles — AI, software, and economics, verified at the source.',
		heroTagline: 'Knowledge built from first principles.',
		heroCta: 'Read the latest posts →',
		topicsTitle: 'What this blog covers',
		recentPosts: 'Recent posts',
		viewAllPosts: 'View all posts →',
		backToAll: '← Back to all posts',
		emptyCategory: 'No posts published in this category yet.',
		comments: 'Comments',
		switchTo: '한국어',
		aboutTitle: 'About',
		lastUpdatedOn: 'Last updated on',
		footerRights: 'Looper. All rights reserved.',
		privacyPolicy: 'Privacy Policy',
	},
} as const;

export function t(lang: 'ko' | 'en') {
	return UI[lang];
}
