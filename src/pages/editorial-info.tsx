import { Link } from 'react-router-dom';
import { brand } from '../config/brand';
import { paths } from '../config/navigation';
import { siteCopy } from '../config/site-copy';
import { ButtonLink, PageIntro, PageShell } from '../components/ui';

export function SubmissionGuidelinesPage() {
  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Submission Guidelines</span>
      </nav>
      <PageIntro
        eyebrow={siteCopy.submissionGuidelines.eyebrow}
        title={siteCopy.submissionGuidelines.title}
      >
        <p>{siteCopy.submissionGuidelines.introduction}</p>
      </PageIntro>
      <div className="container bottom-space">
        <div className="state-panel" style={{ marginBottom: '2rem' }}>
          <span className="sample-tag">Ready for client copy</span>
          <p>{siteCopy.submissionGuidelines.statusNote}</p>
        </div>
        <div className="corridor-prose">
          <p>
            The Corridor welcomes analytical essays, case comments, and
            comparative research examining India–US cross-border disputes,
            insolvency, foreign investment, regulation, and transactions.
          </p>
          <p>
            Final manuscript length requirements, citation style, double-blind
            peer-review steps, and publication timelines will be posted here
            once confirmed by the Editorial Board. In the meantime, direct any
            editorial questions to{' '}
            <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
          </p>
        </div>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <ButtonLink to={paths.submit}>View submission form preview</ButtonLink>
          <ButtonLink to={paths.contact} variant="secondary">
            Contact the editors
          </ButtonLink>
        </div>
      </div>
    </PageShell>
  );
}

export function JoinOurTeamPage() {
  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Join Our Team</span>
      </nav>
      <PageIntro
        eyebrow={siteCopy.joinOurTeam.eyebrow}
        title={siteCopy.joinOurTeam.title}
      >
        <p>{siteCopy.joinOurTeam.introduction}</p>
      </PageIntro>
      <div className="container bottom-space">
        <div className="state-panel" style={{ marginBottom: '2rem' }}>
          <span className="sample-tag">Ready for client copy</span>
          <p>{siteCopy.joinOurTeam.statusNote}</p>
        </div>
        <div className="corridor-prose">
          <p>
            We are building a dedicated community of law students, researchers,
            and editors who think fluently across Indian and American legal
            traditions.
          </p>
          <p>
            Open roles for the Editorial Team and Research Team, along with
            application instructions and deadlines, will appear here when the
            next recruitment cycle opens. Prospective applicants may reach us at{' '}
            <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
          </p>
        </div>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <ButtonLink to={paths.team}>Meet the Core Team</ButtonLink>
          <ButtonLink to={paths.contact} variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </PageShell>
  );
}
