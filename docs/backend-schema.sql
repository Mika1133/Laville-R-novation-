-- Prepared schema for a NEW dedicated Laville Supabase project.
-- Review before execution. Not applied to any live database.
begin;
create table public.laville_requests (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 kind text not null check (kind in ('devis','rdv','contact','qr')),
 need text not null check (length(need) between 1 and 150),
 city text not null check (length(city) between 1 and 120),
 description text not null default '' check (length(description)<=3000),
 name text not null check (length(name) between 1 and 150),
 email text not null check (length(email) between 3 and 254),
 phone text not null default '' check (length(phone)<=40),
 requested_date date, period text check (period in ('Matin','Après-midi')),
 privacy_ack boolean not null check (privacy_ack),
 status text not null default 'nouveau' check (status in ('nouveau','à rappeler','traité','archivé')),
 check (kind<>'rdv' or (requested_date is not null and period is not null))
);
create table public.laville_clients (
 id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),
 name text not null,email text,phone text,address text,notes text,
 source_request_id uuid unique references public.laville_requests(id) on delete set null
);
create table public.laville_appointments (
 id uuid primary key default gen_random_uuid(),client_id uuid references public.laville_clients(id) on delete set null,
 starts_at timestamptz not null,ends_at timestamptz not null,subject text not null,
 status text not null default 'confirmé' check (status in ('confirmé','annulé','terminé')),check(ends_at>starts_at)
);
create extension if not exists btree_gist with schema extensions;
alter table public.laville_appointments add constraint laville_no_overlap exclude using gist (tstzrange(starts_at,ends_at,'[)') with &&) where (status='confirmé');
create table public.laville_drafts (
 id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),
 client_id uuid references public.laville_clients(id) on delete restrict,
 kind text not null check(kind in ('devis','facture')),payload jsonb not null check(jsonb_typeof(payload)='object')
);
create table public.laville_purchases (
 id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),
 supplier text not null,reference text,invoice_date date,amount_cents bigint not null check(amount_cents>=0),paid boolean not null default false,document_path text
);
create table public.laville_media (
 id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),
 slot text not null,category text,title text,description text,storage_path text not null unique,
 approved_for_publication boolean not null default false
);
-- Deny all unauthenticated access; administrator privilege is stored in protected app_metadata only.
do $$
declare t text;
begin
 foreach t in array array['laville_requests','laville_clients','laville_appointments','laville_drafts','laville_purchases','laville_media'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy admin_only on public.%I for all to authenticated using ((select auth.jwt()->''app_metadata''->>''laville_role'')=''admin'') with check ((select auth.jwt()->''app_metadata''->>''laville_role'')=''admin'')',t);
 end loop;
end $$;
grant insert on public.laville_requests, public.laville_clients to service_role;
grant select on public.laville_media to service_role;
-- One lead-to-client record per submitted request, grouped by the administrator later.
create function public.laville_create_client_from_request() returns trigger
language plpgsql security invoker set search_path='' as $
begin
 insert into public.laville_clients(name,email,phone,source_request_id) values(new.name,new.email,new.phone,new.id);
 return new;
end $;
revoke all on function public.laville_create_client_from_request() from public,anon,authenticated;
grant execute on function public.laville_create_client_from_request() to service_role;
create trigger laville_request_client after insert on public.laville_requests for each row execute function public.laville_create_client_from_request();
-- Storage remains private; only the authenticated admin may manage it.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('laville-private','laville-private',false,12582912,array['image/jpeg','image/png','image/webp','image/avif','application/pdf'])
on conflict (id) do nothing;
create policy laville_admin_storage on storage.objects for all to authenticated
using (bucket_id='laville-private' and (select auth.jwt()->'app_metadata'->>'laville_role')='admin')
with check (bucket_id='laville-private' and (select auth.jwt()->'app_metadata'->>'laville_role')='admin');
commit;
-- Final invoice issuance, numbering, retention and electronic invoicing intentionally not implemented here.
