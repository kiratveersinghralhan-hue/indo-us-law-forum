import { useEffect, useState } from 'react';
import { brand } from '../config/brand';
import { siteCopy } from '../config/site-copy';
import { useDemoEnvironment } from './context';
import { Button, Field, Input, Select, Textarea } from '../components/ui';

const staticAssets = [
  { name: 'Logo 2048 PNG (Transparent)', path: '/brand/the-corridor-logo-2048.png' },
  { name: 'Logo 1024 WebP (Transparent)', path: '/brand/the-corridor-logo-1024.webp' },
  { name: 'Logo 512 PNG (Transparent)', path: '/brand/the-corridor-logo-512.png' },
  { name: 'Logo 1024 PNG (White OG)', path: '/brand/the-corridor-logo-white-bg-1024.png' },
  { name: 'Dilraj Dhillon Portrait', path: '/team/dilraj-dhillon.webp' },
  { name: 'Saheyba Rai Portrait', path: '/team/saheyba-rai.webp' },
  { name: 'Arnab Chakraborty Portrait', path: '/team/arnab-chakraborty.webp' },
  { name: 'Shaona Kundu Portrait', path: '/team/shaona-kundu.webp' },
];

export function AdminMediaPage() {
  const live = !!useDemoEnvironment().backend;
  return (
    <section className="admin-content">
      <p className="eyebrow">Media Library</p>
      <h2>Brand & Editorial Assets</h2>
      <p style={{ marginBottom: '1.5rem' }}>
        {live
          ? 'Approved static brand assets are shown below. Uploaded article covers and team portraits are stored in the private editorial-images bucket.'
          : 'Local preview assets from public/brand/ and public/team/. Connected uploads use the private editorial-images Supabase Storage bucket.'}
      </p>
      <div className="admin-media-grid">
        {staticAssets.map((asset) => (
          <figure key={asset.path} className="admin-media-card">
            <img src={asset.path} alt={asset.name} />
            <figcaption>
              <strong>{asset.name}</strong>
              <br />
              <code>{asset.path}</code>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

type EditablePage = {
  slug:
    | 'about'
    | 'vision'
    | 'contact'
    | 'submission-guidelines'
    | 'join-our-team'
    | 'privacy'
    | 'terms';
  title: string;
  body: string;
  metaTitle: string;
  metaDescription: string;
  status: 'published' | 'draft';
};

const initialPages: EditablePage[] = [
  {
    slug: 'about',
    title: 'About Us',
    body: `${siteCopy.about.lead}\n\n${siteCopy.about.body}`,
    metaTitle: 'About Us · The Corridor',
    metaDescription: siteCopy.about.lead,
    status: 'published',
  },
  {
    slug: 'vision',
    title: 'Our Vision',
    body: siteCopy.about.visionParagraphs.join('\n\n'),
    metaTitle: 'Our Vision · The Corridor',
    metaDescription: siteCopy.about.visionParagraphs[0],
    status: 'published',
  },
  {
    slug: 'contact',
    title: 'Contact',
    body: `Direct email: ${brand.contactEmail}`,
    metaTitle: 'Contact · The Corridor',
    metaDescription: `Contact The Corridor at ${brand.contactEmail}.`,
    status: 'published',
  },
  {
    slug: 'submission-guidelines',
    title: 'Submission Guidelines',
    body: siteCopy.submissionGuidelines.introduction,
    metaTitle: 'Submission Guidelines · The Corridor',
    metaDescription: siteCopy.submissionGuidelines.introduction,
    status: 'draft',
  },
  {
    slug: 'join-our-team',
    title: 'Join Our Team',
    body: siteCopy.joinOurTeam.introduction,
    metaTitle: 'Join Our Team · The Corridor',
    metaDescription: siteCopy.joinOurTeam.introduction,
    status: 'draft',
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    body: 'Draft privacy policy pending legal sign-off.',
    metaTitle: 'Privacy Policy · The Corridor',
    metaDescription: 'Draft privacy policy for The Corridor.',
    status: 'draft',
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    body: 'Draft terms of use pending legal sign-off.',
    metaTitle: 'Terms of Use · The Corridor',
    metaDescription: 'Draft terms of use for The Corridor.',
    status: 'draft',
  },
];

export function AdminCmsPagesPage() {
  const [pages, setPages] = useState(initialPages);
  const [selected, setSelected] = useState<EditablePage['slug']>('about');
  const [savedNotice, setSavedNotice] = useState('');
  const current = pages.find((p) => p.slug === selected)!;

  function update(patch: Partial<EditablePage>) {
    setPages((prev) =>
      prev.map((p) => (p.slug === selected ? { ...p, ...patch } : p)),
    );
    setSavedNotice('');
  }

  return (
    <section className="admin-content">
      <p className="eyebrow">Static Pages & SEO</p>
      <h2>Pages CMS</h2>
      <p style={{ marginBottom: '1.25rem' }}>
        Manage About Us, Our Vision, Contact, Privacy Policy, and Terms of Use
        along with per-page SEO metadata. Apply migration{' '}
        <code>20261223000000_cms_pages_and_seo_metadata.sql</code> for live
        Supabase persistence.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {pages.map((p) => (
          <Button
            key={p.slug}
            variant={p.slug === selected ? 'primary' : 'secondary'}
            onClick={() => {
              setSelected(p.slug);
              setSavedNotice('');
            }}
          >
            {p.title}
          </Button>
        ))}
      </div>
      <div className="admin-seo-grid">
        <Field id="cms-page-title" label="Page title">
          <Input
            id="cms-page-title"
            value={current.title}
            onChange={(e) => update({ title: e.target.value })}
          />
        </Field>
        <Field id="cms-page-status" label="Status">
          <Select
            id="cms-page-status"
            value={current.status}
            onChange={(e) =>
              update({ status: e.target.value as 'published' | 'draft' })
            }
          >
            <option value="published">Published</option>
            <option value="draft">Draft (pending sign-off)</option>
          </Select>
        </Field>
        <Field id="cms-page-body" label="Page copy">
          <Textarea
            id="cms-page-body"
            rows={8}
            value={current.body}
            onChange={(e) => update({ body: e.target.value })}
          />
        </Field>
        <Field id="cms-meta-title" label="SEO Meta Title">
          <Input
            id="cms-meta-title"
            value={current.metaTitle}
            onChange={(e) => update({ metaTitle: e.target.value })}
          />
        </Field>
        <Field id="cms-meta-desc" label="SEO Meta Description">
          <Textarea
            id="cms-meta-desc"
            rows={3}
            value={current.metaDescription}
            onChange={(e) => update({ metaDescription: e.target.value })}
          />
        </Field>
        <div>
          <Button
            onClick={() =>
              setSavedNotice(
                `Updated "${current.title}" in workspace session.`,
              )
            }
          >
            Save page
          </Button>
        </div>
        {savedNotice && (
          <p role="status" className="admin-feedback">
            {savedNotice}
          </p>
        )}
      </div>
    </section>
  );
}

export function AdminStaffPage() {
  const env = useDemoEnvironment();
  const role = env.backend?.getSession().role ?? 'local-demo';
  return (
    <section className="admin-content">
      <p className="eyebrow">Access Control · Admin Only</p>
      <h2>Staff Roles</h2>
      <div className="state-panel">
        <p>
          <strong>Current role:</strong> {role}
        </p>
        <p>
          Staff account records live in <code>private.staff_accounts</code> and
          are protected by RLS and <code>private.is_admin()</code>. Provisioning
          new accounts requires an administrator via Supabase Auth and the{' '}
          <code>public.list_staff_accounts()</code> RPC defined in migration{' '}
          <code>20261223000000_cms_pages_and_seo_metadata.sql</code>.
        </p>
      </div>
    </section>
  );
}

export function AdminAuditLogsPage() {
  const env = useDemoEnvironment();
  const [items, setItems] = useState<{ id: string; at: string; message: string }[]>([]);
  useEffect(() => {
    void env.admin
      .readSnapshot()
      .then((snap) => setItems(snap.activity ?? []))
      .catch(() => setItems([]));
  }, [env]);
  return (
    <section className="admin-content">
      <p className="eyebrow">Activity · Read-Only</p>
      <h2>Audit Logs</h2>
      {items.length ? (
        <ul className="admin-activity">
          {items.map((entry) => (
            <li key={entry.id}>
              <time>{entry.at}</time>
              <span>{entry.message}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>No recorded editorial activity yet.</p>
      )}
    </section>
  );
}
