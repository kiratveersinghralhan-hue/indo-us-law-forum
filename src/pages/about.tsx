import { Link } from 'react-router-dom';
import { brand } from '../config/brand';
import { paths } from '../config/navigation';
import { siteCopy } from '../config/site-copy';
import { ButtonLink, PageIntro, PageShell } from '../components/ui';

export function AboutPage() {
  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">About Us</span>
      </nav>
      <PageIntro eyebrow={siteCopy.about.eyebrow} title="About Us">
        <p>
          An independent, student-led research platform dedicated to the legal
          relationship between India and the United States.
        </p>
      </PageIntro>
      <div className="container bottom-space">
        <section className="corridor-page-section" aria-labelledby="about-heading">
          <div className="about-mandate-grid">
            <div className="about-mandate-identity">
              <img
                src={brand.logoWebp}
                alt={`${brand.name} — ${brand.descriptor}`}
                className="about-mandate-logo"
                width={96}
                height={96}
              />
              <div>
                <p className="eyebrow">01 / About Us</p>
                <h2 id="about-heading">
                  {siteCopy.about.title}
                  <br />
                  <em>{siteCopy.about.italic}</em>
                </h2>
              </div>
            </div>
            <div className="corridor-prose">
              <p>{siteCopy.about.lead}</p>
              <p>{siteCopy.about.body}</p>
            </div>
          </div>
          <div className="about-pillars">
            {siteCopy.about.pillars.map((pillar) => (
              <div key={pillar.index} className="about-pillar">
                <span className="about-pillar-index">{pillar.index}</span>
                <strong>{pillar.title}</strong>
                <p>{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="corridor-page-section" aria-labelledby="vision-heading">
          <p className="eyebrow">02 / {siteCopy.about.visionEyebrow}</p>
          <h2 id="vision-heading">
            {siteCopy.about.visionTitle} <em>{siteCopy.about.visionItalic}</em>
          </h2>
          <div className="corridor-prose">
            {siteCopy.about.visionParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: '2rem', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <ButtonLink to={paths.team}>Meet the Core Team</ButtonLink>
            <ButtonLink to={paths.articles} variant="secondary">
              Explore Articles
            </ButtonLink>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
