-- Idempotent seed script for The Corridor (Dec 22, 2026 approved PDF content).
-- Run manually in Supabase SQL Editor AFTER applying 20261223000000_cms_pages_and_seo_metadata.sql.
-- Safe to re-run: uses ON CONFLICT upserts. Does NOT delete or overwrite articles/cases/categories.

insert into public.site_pages (slug, title, eyebrow, body, meta_title, meta_description, status)
values
  (
    'about',
    'About Us',
    'About Us · India-US Cross Border Law',
    jsonb_build_array(
      jsonb_build_object('type', 'paragraph', 'text', 'The Corridor: India–US Cross Border Law is an independent, student-led research platform dedicated to the legal relationship between India and the United States. The two countries are linked by trade, technology, investment and migration, and that activity raises a steady stream of legal questions that neither country’s scholarship fully answers on its own. We study those questions from both sides.'),
      jsonb_build_object('type', 'paragraph', 'text', 'Our work centres on cross-border disputes and transactions. We set Indian and American doctrine side by side, show where the two systems converge and where they diverge, and explain what that means for the lawyers, founders and institutions who work between them. A founding team of students leads a growing group of researchers and editors, guided by an advisory panel of distinguished professors and practitioners with experience of both the Indian and American legal systems. We are independent of any institution, which lets us choose our questions freely.')
    ),
    'About Us · The Corridor',
    'The Corridor: India–US Cross Border Law is an independent, student-led research platform dedicated to the legal relationship between India and the United States.',
    'published'
  ),
  (
    'vision',
    'Our Vision',
    'Our Vision · India-US Cross Border Law',
    jsonb_build_array(
      jsonb_build_object('type', 'paragraph', 'text', 'We want The Corridor to become the leading student-founded home for India–US comparative legal scholarship. The legal path between the two countries is growing fast, but the people who understand both ends of it are few. We want to train and connect a generation of young lawyers who think fluently in both traditions.'),
      jsonb_build_object('type', 'paragraph', 'text', 'In the near term, we are building a consistent, high-quality body of published work that students, practitioners and scholars on both sides can rely on and cite. Over time, we hope to add a speaker series, structured research and publishing opportunities, and a pipeline that helps committed contributors grow into serious cross-border legal careers, giving courts, firms and policymakers a clearer comparative map of Indian and American law.'),
      jsonb_build_object('type', 'paragraph', 'text', 'The next phase of our work is a repository of India–US cases and publicly available arbitral awards: one place to find the decisions that involve parties, deals or legal questions from both countries, each with a concise summary. We are developing an AI model to help us find, sort and summarise these decisions, with our researchers checking every summary before it is published. In the long term, we aim to make The Corridor the foremost platform for research and scholarship on India–US cross-border disputes.')
    ),
    'Our Vision · The Corridor',
    'Building the leading student-founded home for India–US comparative legal scholarship and a verified repository of cross-border cases and arbitral awards.',
    'published'
  ),
  (
    'contact',
    'Contact',
    'Contact · India-US Cross Border Law',
    jsonb_build_array(
      jsonb_build_object('type', 'paragraph', 'text', 'For editorial inquiries, research collaborations, or speaker and publication questions, write to contact@thecorridor.co.in.')
    ),
    'Contact · The Corridor',
    'Reach The Corridor at contact@thecorridor.co.in.',
    'published'
  ),
  (
    'privacy',
    'Privacy Policy',
    'Draft · Pending legal sign-off',
    jsonb_build_array(
      jsonb_build_object('type', 'paragraph', 'text', 'Draft privacy policy pending formal legal sign-off by The Corridor editorial board.')
    ),
    'Privacy Policy · The Corridor',
    'Draft privacy policy for The Corridor.',
    'draft'
  ),
  (
    'terms',
    'Terms of Use',
    'Draft · Pending legal sign-off',
    jsonb_build_array(
      jsonb_build_object('type', 'paragraph', 'text', 'Draft terms of use pending formal legal sign-off by The Corridor editorial board.')
    ),
    'Terms of Use · The Corridor',
    'Draft terms of use for The Corridor.',
    'draft'
  )
on conflict (slug) do update set
  title = excluded.title,
  eyebrow = excluded.eyebrow,
  body = excluded.body,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  status = excluded.status,
  updated_at = now();

-- Update contact email in homepage_settings without overwriting hero copy or sections
update public.homepage_settings
set data = jsonb_set(data, '{contact,email}', '"contact@thecorridor.co.in"'::jsonb, true),
    updated_at = now()
where id = true;
