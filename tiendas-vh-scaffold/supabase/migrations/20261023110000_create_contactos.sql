create table if not exists public.contactos (
  id bigint generated always as identity primary key,
  nombre text not null
    check (char_length(btrim(nombre)) between 1 and 120),
  email text not null
    check (
      char_length(email) between 3 and 254
      and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  telefono text not null
    check (telefono ~ '^[0-9]{10}$'),
  created_at timestamptz not null default now()
);

alter table public.contactos enable row level security;

revoke all privileges on table public.contactos from anon, authenticated;
grant insert on table public.contactos to anon;
grant usage on sequence public.contactos_id_seq to anon;

drop policy if exists contactos_insert_anon on public.contactos;
create policy contactos_insert_anon
  on public.contactos
  for insert
  to anon
  with check (true);
