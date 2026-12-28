-- Historial de cálculos por usuario. Tabla nueva: no borra ni cambia datos existentes.
create table public.historial_calculos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  operacion text not null check (operacion in ('iva', 'quitar_iva', 'descuento')),
  -- 12 decimales: guarda el precio tal como se calculó, sin redondearlo.
  precio numeric(22, 12) not null check (precio >= 0),
  resultado jsonb not null,
  creado_en timestamptz not null default now()
);

create index historial_calculos_user_fecha_idx on public.historial_calculos (user_id, creado_en desc);

alter table public.historial_calculos enable row level security;

-- Cada usuario solo lee lo suyo.
create policy "historial_leer_propio" on public.historial_calculos
  for select to authenticated
  using (user_id = (select auth.uid()));

-- Cada usuario solo agrega a su nombre.
create policy "historial_agregar_propio" on public.historial_calculos
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- Sin políticas de update ni delete: el historial no se edita ni se borra desde la aplicación.
-- Sin acceso para el rol anónimo (sin sesión no se lee ni se escribe).
revoke all on public.historial_calculos from anon;
grant select, insert on public.historial_calculos to authenticated;
