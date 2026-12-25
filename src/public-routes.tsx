import { HomePage } from './pages/home';
import { AboutPage } from './pages/about';
import { TeamPage } from './pages/team';
import { ArticlesPage, CasesPage } from './pages/collections';
import { ArticleDetailPage, CaseDetailPage } from './pages/details';
import { ContactPage } from './pages/contact';
import { SubmissionGuidelinesPage, JoinOurTeamPage } from './pages/editorial-info';
import { LegalPage } from './pages/legal';
import { SubmitPage } from './pages/submit';
import { paths } from './config/navigation';

// Shared by browser navigation and the local HTTP renderer.
export const publicRoutes = [
  { path: paths.home, element: <HomePage /> },
  { path: paths.about, element: <AboutPage /> },
  { path: paths.team, element: <TeamPage /> },
  { path: paths.articles, element: <ArticlesPage /> },
  { path: `${paths.articles}/:slug`, element: <ArticleDetailPage /> },
  { path: paths.cases, element: <CasesPage /> },
  { path: `${paths.cases}/:slug`, element: <CaseDetailPage /> },
  { path: paths.submissionGuidelines, element: <SubmissionGuidelinesPage /> },
  { path: paths.joinOurTeam, element: <JoinOurTeamPage /> },
  { path: paths.contact, element: <ContactPage /> },
  { path: paths.privacy, element: <LegalPage kind="privacy" /> },
  { path: paths.terms, element: <LegalPage kind="terms" /> },
  { path: paths.submit, element: <SubmitPage /> },
];
