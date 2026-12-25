import { useDemoEnvironment } from '../admin/context';
import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { useContentProvider } from '../data/provider-context';
import { useResource } from '../hooks/use-resource';
import { TeamCard } from '../components/content';
import { sampleTeam } from '../data/mock-data';
import { brand } from '../config/brand';
import { paths } from '../config/navigation';
import { siteCopy } from '../config/site-copy';
import {
  PageIntro,
  PageShell,
} from '../components/ui';

type GroupKey = 'editorial' | 'research' | null;

export function TeamPage() {
  const env = useDemoEnvironment();
  const provider = useContentProvider();
  const load = useCallback(() => provider.listTeam(), [provider]);
  const { state } = useResource(load, 'team');
  const [openGroup, setOpenGroup] = useState<GroupKey>(null);

  const members =
    state.status === 'ready' && state.data.length > 0 ? state.data : sampleTeam;

  const toggleGroup = (key: 'editorial' | 'research') =>
    setOpenGroup((current) => (current === key ? null : key));

  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Team</span>
      </nav>
      <PageIntro eyebrow={siteCopy.team.eyebrow} title="Core Team">
        <p>{siteCopy.team.introduction}</p>
      </PageIntro>
      <div className="container bottom-space">
        <div className="team-board-header team-board-header--large" data-reveal>
          <div>
            <h2 id="core-team-heading">Core Team</h2>
          </div>
        </div>

        <div className="team-grid" data-reveal>
          {members.map((profile) => (
            <TeamCard key={profile.id} profile={profile} />
          ))}
        </div>

        <section
          className="corridor-page-section"
          aria-labelledby="advisory-heading"
          data-reveal
          style={{ marginTop: '3.5rem' }}
        >
          <p className="eyebrow">Advisory Panel · Pending publication</p>
          <h2 id="advisory-heading">Advisory Panel</h2>
          <div className="state-panel">
            <span className="sample-tag">Pending editorial publication</span>
            <p>
              An advisory panel of distinguished professors and practitioners
              with experience of both the Indian and American legal systems
              guides {brand.name}. Profiles are editable in{' '}
              {env.backend ? 'the staff administration workspace (/admin/team)' : '/admin/team'}{' '}
              and remain unpublished until confirmed.
            </p>
          </div>
        </section>

        <section
          className="corridor-page-section team-groups-section"
          aria-label="Additional teams"
          data-reveal
        >
          <div className="team-group-switches">
            <button
              type="button"
              className={`team-group-card ${openGroup === 'editorial' ? 'is-active' : ''}`}
              aria-expanded={openGroup === 'editorial'}
              aria-controls="editorial-team-panel"
              onClick={() => toggleGroup('editorial')}
            >
              <span className="eyebrow">Editorial Wing</span>
              <strong>Meet the Editorial Team</strong>
              <span className="team-group-cta">
                {openGroup === 'editorial' ? 'Hide section −' : 'View team →'}
              </span>
            </button>
            <button
              type="button"
              className={`team-group-card ${openGroup === 'research' ? 'is-active' : ''}`}
              aria-expanded={openGroup === 'research'}
              aria-controls="research-team-panel"
              onClick={() => toggleGroup('research')}
            >
              <span className="eyebrow">Research Wing</span>
              <strong>Meet the Research Team</strong>
              <span className="team-group-cta">
                {openGroup === 'research' ? 'Hide section −' : 'View team →'}
              </span>
            </button>
          </div>

          {openGroup === 'editorial' && (
            <div
              id="editorial-team-panel"
              className="state-panel team-group-panel"
              role="region"
              aria-label="Editorial Team"
            >
              <span className="sample-tag">Admin-editable · Pending members</span>
              <h3>Editorial Team</h3>
              <p>
                Additional Editorial Team members will appear here once added
                and published in{' '}
                {env.backend ? 'the staff administration workspace (/admin/team)' : '/admin/team'}.
              </p>
            </div>
          )}

          {openGroup === 'research' && (
            <div
              id="research-team-panel"
              className="state-panel team-group-panel"
              role="region"
              aria-label="Research Team"
            >
              <span className="sample-tag">Admin-editable · Pending members</span>
              <h3>Research Team</h3>
              <p>
                Additional Research Team members will appear here once added and
                published in{' '}
                {env.backend ? 'the staff administration workspace (/admin/team)' : '/admin/team'}.
              </p>
            </div>
          )}
        </section>
      </div>
    </PageShell>
  );
}
