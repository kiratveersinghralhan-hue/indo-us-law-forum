import { Link } from 'react-router-dom';
import { brand } from '../config/brand';
import { paths } from '../config/navigation';
import { PageIntro, PageShell } from '../components/ui';

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">{title}</span>
      </nav>
      <PageIntro eyebrow="Draft · Pending legal sign-off" title={title}>
        <p>
          This page is editable from the admin workspace (/admin/pages) and
          remains a draft pending formal legal review before public launch.
        </p>
      </PageIntro>
      <div className="container bottom-space">
        <div className="state-panel" style={{ marginBottom: '2rem' }}>
          <span className="sample-tag">Draft — pending legal sign-off</span>
          <p>
            Final {title.toLowerCase()} text will be approved by the editorial
            board of {brand.name} and published via the CMS.
          </p>
        </div>
        <div className="corridor-prose">
          {isPrivacy ? (
            <>
              <p>
                {brand.name} respects visitor privacy. This preview site stores
                only local motion preferences in your browser and does not
                transmit personal data through disabled submission forms.
              </p>
              <p>
                For privacy questions, contact{' '}
                <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
              </p>
            </>
          ) : (
            <>
              <p>
                Content published on {brand.name} is provided for independent
                academic and comparative legal research purposes only and does
                not constitute legal advice.
              </p>
              <p>
                For citation, republication, or editorial permissions, contact{' '}
                <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </PageShell>
  );
}
