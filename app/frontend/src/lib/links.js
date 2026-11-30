export const ATOMS_ORIGIN = 'https://atoms.dev';

export const PROMPT_PARAM = 'prompt';
export const MAX_PROMPT_LENGTH = 2000;

/** atoms.dev serves Chinese under /zh and English at the root. */
const atomsPath = (locale, path = '') => `${ATOMS_ORIGIN}${locale === 'zh' ? '/zh' : ''}${path}`;

/** External destinations in the visitor's language. */
export function externalLinks(locale) {
  return {
    templates: atomsPath(locale, '/templates'),
    pricing: atomsPath(locale, '/pricing'),
    blog: atomsPath(locale, '/blog'),
    privacy: atomsPath(locale, '/privacy-policy'),
    terms: atomsPath(locale, '/terms-of-service'),
    help: locale === 'zh' ? 'https://help.atoms.dev/zh-CN/' : 'https://help.atoms.dev/en/',
    discord: 'https://discord.gg/NMrp44aahe',
    github: 'https://github.com/FoundationAgents',
    youtube: 'https://www.youtube.com/watch?v=es7cLQBc7ns',
    x: 'https://x.com/atoms_dev',
    reddit: 'https://www.reddit.com/r/Atoms_dev/',
  };
}

/** In-site homepage route in the given language, e.g. /zh/homepage. */
export const homePath = (locale = 'zh') => `/${locale}/homepage`;

/** Builds the in-site register route in the given language, carrying the user's idea when present. */
export function registerPath(prompt = '', locale = 'zh') {
  const base = `/${locale}/register`;
  const value = prompt.trim().slice(0, MAX_PROMPT_LENGTH);
  return value ? `${base}?${PROMPT_PARAM}=${encodeURIComponent(value)}` : base;
}

/** Builds the Atoms workspace URL in the visitor's language, forwarding the idea. */
export function atomsBuildUrl(prompt = '', locale = 'zh') {
  const base = locale === 'zh' ? `${ATOMS_ORIGIN}/zh` : `${ATOMS_ORIGIN}/`;
  const value = prompt.trim().slice(0, MAX_PROMPT_LENGTH);
  return value ? `${base}?${PROMPT_PARAM}=${encodeURIComponent(value)}` : base;
}
