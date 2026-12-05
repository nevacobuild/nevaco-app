-- NEVACO Job Map: company legal checklist (lawyer meeting questions)
-- One row holds which questions are ticked and the lawyer's answers per branch.
-- A secret read-only link lets one outside person read the questions (no notes, no other app data).

create table if not exists public.legal_checklist (
  id text primary key default 'main',
  checked jsonb not null default '{}'::jsonb,
  notes jsonb not null default '{}'::jsonb,
  files jsonb not null default '{}'::jsonb,
  share_on boolean not null default false,
  share_token text unique not null default replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-',''),
  updated_at timestamptz default now()
);
-- documents to show the lawyer (stored privately in the job-files bucket under legal/)
alter table public.legal_checklist add column if not exists files jsonb not null default '{}'::jsonb;

drop trigger if exists legal_checklist_touch on public.legal_checklist;
create trigger legal_checklist_touch before update on public.legal_checklist for each row execute function public.touch_updated_at();

alter table public.legal_checklist enable row level security;
drop policy if exists "team manages legal" on public.legal_checklist;
create policy "team manages legal" on public.legal_checklist
  for all to authenticated using (public.is_team()) with check (public.is_team());

insert into public.legal_checklist (id) values ('main') on conflict (id) do nothing;

-- Outside reader: only the ticks, only while sharing is on, only with the secret link
create or replace function public.get_shared_legal(p_token text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('checked', l.checked, 'updated_at', l.updated_at)
  from public.legal_checklist l
  where l.share_on and length(coalesce(p_token,'')) >= 32 and l.share_token = p_token;
$$;
revoke all on function public.get_shared_legal(text) from public;
grant execute on function public.get_shared_legal(text) to anon, authenticated;

-- Team: make a new secret link (the old one stops working)
create or replace function public.new_legal_link() returns text
language plpgsql security definer set search_path = public as $$
declare t text := replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','');
begin
  if not public.is_team() then raise exception 'Not allowed'; end if;
  update public.legal_checklist set share_token = t where id = 'main';
  return t;
end $$;
revoke all on function public.new_legal_link() from public;
grant execute on function public.new_legal_link() to authenticated;

select 'Legal checklist ready' as result;
