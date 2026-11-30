-- Centre Hospitalier La Grâce — base de données (Supabase / PostgreSQL)
-- Toutes les tables, fonctions et le dossier de stockage portent le préfixe hg_ / hg-
-- pour cohabiter sans risque avec une autre application dans le même projet.
-- À exécuter une fois dans l'éditeur SQL du projet Supabase.

create extension if not exists pgcrypto with schema extensions;

-- Administrateurs (comptes Supabase Auth autorisés à gérer le site)
create table if not exists hg_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function hg_est_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from hg_admins where user_id = auth.uid());
$$;

-- Offres d'emploi
create table if not exists hg_offres (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  service text,
  type_contrat text,
  lieu text,
  description text,
  profil text,
  date_limite date,
  publiee boolean not null default false,
  created_at timestamptz not null default now()
);

-- Candidatures
create table if not exists hg_candidatures (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  offre_id uuid references hg_offres(id) on delete set null,
  nom text not null,
  prenom text not null,
  email text not null,
  telephone text not null,
  poste_souhaite text,
  message text,
  cv_path text not null,
  statut text not null default 'recue'
    check (statut in ('recue','en_examen','entretien','retenue','non_retenue')),
  created_at timestamptz not null default now()
);

create table if not exists hg_statut_historique (
  id bigint generated always as identity primary key,
  candidature_id uuid not null references hg_candidatures(id) on delete cascade,
  statut text not null,
  message text,
  created_at timestamptz not null default now()
);

-- Demandes de rendez-vous
create table if not exists hg_rendez_vous (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (length(nom) between 2 and 120),
  telephone text not null check (length(telephone) between 6 and 30),
  email text,
  service text,
  date_souhaitee date,
  motif text check (motif is null or length(motif) <= 2000),
  traite boolean not null default false,
  created_at timestamptz not null default now()
);

-- Sécurité (RLS)
alter table hg_admins enable row level security;
alter table hg_offres enable row level security;
alter table hg_candidatures enable row level security;
alter table hg_statut_historique enable row level security;
alter table hg_rendez_vous enable row level security;

create policy "hg_admins lisent hg_admins" on hg_admins for select using (hg_est_admin());
create policy "hg public lit offres publiees" on hg_offres for select using (publiee or hg_est_admin());
create policy "hg_admins gerent hg_offres" on hg_offres for all using (hg_est_admin()) with check (hg_est_admin());
create policy "hg_admins lisent hg_candidatures" on hg_candidatures for select using (hg_est_admin());
create policy "hg_admins lisent historique" on hg_statut_historique for select using (hg_est_admin());
create policy "hg public envoie rdv" on hg_rendez_vous for insert to anon, authenticated with check (traite = false);
create policy "hg_admins lisent rdv" on hg_rendez_vous for select using (hg_est_admin());
create policy "hg_admins modifient rdv" on hg_rendez_vous for update using (hg_est_admin()) with check (hg_est_admin());

-- Dépôt d'une candidature (public) : renvoie le numéro de dossier
create or replace function hg_deposer_candidature(
  p_offre_id uuid, p_nom text, p_prenom text, p_email text, p_telephone text,
  p_poste_souhaite text, p_message text, p_cv_path text
) returns text
language plpgsql security definer set search_path = public as $$
declare
  v_ref text;
  v_id uuid;
begin
  if coalesce(trim(p_nom),'') = '' or coalesce(trim(p_prenom),'') = '' or p_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or coalesce(trim(p_telephone),'') = '' or coalesce(p_cv_path,'') = '' then
    raise exception 'Champs obligatoires manquants ou invalides';
  end if;
  if length(p_nom) > 120 or length(p_prenom) > 120 or length(coalesce(p_message,'')) > 4000 then
    raise exception 'Texte trop long';
  end if;
  if p_offre_id is not null and not exists (select 1 from hg_offres where id = p_offre_id and publiee) then
    raise exception 'Offre introuvable ou clôturée';
  end if;
  loop
    v_ref := 'LG-' || to_char(now(), 'YY') || '-' || upper(substr(encode(extensions.gen_random_bytes(4), 'hex'), 1, 6));
    exit when not exists (select 1 from hg_candidatures where reference = v_ref);
  end loop;
  insert into hg_candidatures (reference, offre_id, nom, prenom, email, telephone, poste_souhaite, message, cv_path)
  values (v_ref, p_offre_id, trim(p_nom), trim(p_prenom), lower(trim(p_email)), trim(p_telephone), p_poste_souhaite, p_message, p_cv_path)
  returning id into v_id;
  insert into hg_statut_historique (candidature_id, statut) values (v_id, 'recue');
  return v_ref;
end $$;

-- Suivi d'une candidature (public) : numéro + e-mail doivent correspondre
create or replace function hg_suivre_candidature(p_reference text, p_email text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'reference', c.reference,
    'prenom', c.prenom,
    'poste', coalesce(o.titre, c.poste_souhaite, 'Candidature spontanée'),
    'statut', c.statut,
    'created_at', c.created_at,
    'historique', (select coalesce(json_agg(json_build_object('statut', h.statut, 'message', h.message, 'created_at', h.created_at) order by h.created_at), '[]'::json)
                   from hg_statut_historique h where h.candidature_id = c.id)
  )
  from hg_candidatures c left join hg_offres o on o.id = c.offre_id
  where c.reference = upper(trim(p_reference)) and c.email = lower(trim(p_email));
$$;

-- Changement de statut (admin) avec message visible par le candidat
create or replace function hg_changer_statut(p_id uuid, p_statut text, p_message text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not hg_est_admin() then raise exception 'Accès refusé'; end if;
  update hg_candidatures set statut = p_statut where id = p_id;
  insert into hg_statut_historique (candidature_id, statut, message) values (p_id, p_statut, nullif(trim(p_message), ''));
end $$;

revoke all on function hg_changer_statut(uuid, text, text) from anon;
grant execute on function hg_deposer_candidature(uuid, text, text, text, text, text, text, text) to anon, authenticated;
grant execute on function hg_suivre_candidature(text, text) to anon, authenticated;
grant execute on function hg_est_admin() to anon, authenticated;

-- Stockage des CV : dossier privé, dépôt public autorisé, lecture réservée aux hg_admins
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hg-cv', 'hg-cv', false, 5242880, array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

create policy "hg-cv dépôt public" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'hg-cv');
create policy "hg_admins lisent cv" on storage.objects for select
  using (bucket_id = 'hg-cv' and public.hg_est_admin());

-- Pour donner les droits d'administration à un compte créé dans Authentication > Users :
-- insert into hg_admins (user_id) select id from auth.users where email = 'adresse@exemple.com';

revoke execute on function hg_changer_statut(uuid, text, text) from public, anon;
grant execute on function hg_changer_statut(uuid, text, text) to authenticated;

-- Administrateurs désignés par e-mail (le compte peut être créé après coup)
create table if not exists hg_admin_emails (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);
alter table hg_admin_emails enable row level security;
create policy "hg_admins lisent hg_admin_emails" on hg_admin_emails for select using (hg_est_admin());

create or replace function hg_est_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from hg_admins where user_id = auth.uid())
      or exists (select 1 from hg_admin_emails e
                 join auth.users u on lower(u.email) = e.email
                 where u.id = auth.uid() and u.email_confirmed_at is not null);
$$;

insert into hg_admin_emails (email) values ('lagrace.pservice@live.fr') on conflict do nothing;
