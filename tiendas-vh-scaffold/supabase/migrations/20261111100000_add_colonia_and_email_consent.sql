alter table public.contactos
  add column if not exists colonia text,
  add column if not exists acepta_correos boolean not null default false;

alter table public.contactos
  drop constraint if exists contactos_colonia_required_check;

alter table public.contactos
  add constraint contactos_colonia_required_check
  check (
    colonia is not null
    and char_length(btrim(colonia)) between 1 and 120
  )
  not valid;
