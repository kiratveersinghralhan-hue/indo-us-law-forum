export const paths = {
  home: '/',
  about: '/about',
  team: '/team',
  articles: '/articles',
  cases: '/cases',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  submit: '/submit',
  admin: '/admin',
  article: (slug: string) => `/articles/${encodeURIComponent(slug)}`,
  case: (slug: string) => `/cases/${encodeURIComponent(slug)}`,
} as const;
export const navigation = [
  { label: 'Home', to: paths.home },
  { label: 'About', to: paths.about },
  { label: 'Team', to: paths.team },
  { label: 'Articles', to: paths.articles },
  { label: 'Cases', to: paths.cases },
  { label: 'Contact', to: paths.contact },
] as const;

export const adminPath = (section = '', id?: string) =>
  `${paths.admin}${section ? `/${section}` : ''}${id ? `/${encodeURIComponent(id)}` : ''}`;
