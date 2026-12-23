// Everything to fill in before the first deploy. Empty links are left out of the page.
export const SITE = {
	// Full public address, including the repository path on GitHub Pages: https://user.github.io/repo
	url: 'https://pandas-studio.github.io',
	title: 'Pandas Studio',
	description: '새 모델과 도구가 실무에서 무엇을 바꾸는지, 원문을 읽고 정리합니다.',
	subscribeUrl: '',
	threadsUrl: '',
};

const base = new URL(SITE.url).pathname.replace(/\/$/, '');

/** Path inside the site, with the base path and a trailing slash as the host serves it. */
export const path = (to = '') => `${base}/${to}`;
