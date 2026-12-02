-- Public portfolio assets only. This bucket must never contain private originals.
-- Writes remain restricted to Dashboard/service_role; no visitor upload policy.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  20971520,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do nothing;
