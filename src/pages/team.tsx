import { useDemoEnvironment } from '../admin/context';
import { useCallback } from 'react';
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
  SampleNotice,
  TextLink,
} from '../components/ui';

export function TeamPage() {
  const env = useDemoEnvironment();
  const provider = useContentProvider();
  const load = useCallback(() => provider.listTeam(), [provider]);
  const { state } = useResource(load, 'team');
  const members =
    state.status === 'ready' && state.data.length > 0 ? state.data : sampleTeam;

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
        <SampleNotice>{siteCopy.team.note}</SampleNotice>

        <section
          className="about-mandate-band"
          aria-labelledby="about-mandate-heading"
          data-reveal
        >
          <div className="about-mandate-grid">
            <div className="about-mandate-identity">
              <img
                src={brand.logoWebp}
                alt={`${brand.name} — ${brand.descriptor}`}
                className="about-mandate-logo"
                width={88}
                height={88}
              />
              <div>
                <p className="eyebrow">{siteCopy.about.eyebrow}</p>
                <h2 id="about-mandate-heading">
                  {siteCopy.about.title}
                  <br />
                  <em>{siteCopy.about.italic}</em>
                </h2>
              </div>
            </div>
            <div className="about-mandate-copy">
              <p className="about-mandate-lead">{siteCopy.about.lead}</p>
              <p>{siteCopy.about.body}</p>
              <div style={{ marginTop: '1rem' }}>
                <TextLink to={paths.about}>Read About Us & Our Vision</TextLink>
              </div>
            </div>
          </div>
        </section>

        <div className="team-board-header" data-reveal>
          <div>
            <p className="eyebrow">Core Team</p>
            <h2>Founding editors & research leads</h2>
          </div>
          <p>
            Listed in order: Dilraj Dhillon, Saheyba Rai, Arnab Chakraborty, and
            Shaona Kundu.
          </p>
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
      </div>
    </PageShell>
  );
}
