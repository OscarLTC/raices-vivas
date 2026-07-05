-- Raíces Vivas — Catálogo: categorías, artesanos y productos (multi-tenant).
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run.
-- Requiere que 0001_init.sql ya se haya ejecutado (usa current_user_role()).

-- ─────────────────────────────────────────────────────────────
-- Estado de publicación
-- ─────────────────────────────────────────────────────────────
create type public.content_status as enum ('pending', 'approved', 'rejected');

-- ─────────────────────────────────────────────────────────────
-- Categorías / oficios
-- ─────────────────────────────────────────────────────────────
create table public.categories (
  id text primary key,               -- 'textil', 'ceramica', ...
  label jsonb not null,              -- {"es": "...", "en": "..."}
  sort_order int not null default 0
);
alter table public.categories enable row level security;

create policy "categories_select_all"
  on public.categories for select using (true);
create policy "categories_admin_all"
  on public.categories for all
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

-- ─────────────────────────────────────────────────────────────
-- Artesanos (talleres)
-- ─────────────────────────────────────────────────────────────
create table public.artisans (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  slug text unique not null,
  name text not null,
  role jsonb not null,               -- oficio {es,en}
  region text not null,
  quote jsonb,
  story jsonb,
  inspiration jsonb,
  value jsonb,
  photo_url text,
  palette text[] not null default '{}',
  motif text not null default 'rombos',
  status public.content_status not null default 'pending',
  created_at timestamptz not null default now()
);
alter table public.artisans enable row level security;

create policy "artisans_select_public"
  on public.artisans for select using (status = 'approved');
create policy "artisans_select_own"
  on public.artisans for select using (auth.uid() = owner_id);
create policy "artisans_insert_own"
  on public.artisans for insert with check (auth.uid() = owner_id);
create policy "artisans_update_own"
  on public.artisans for update
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "artisans_delete_own"
  on public.artisans for delete using (auth.uid() = owner_id);
create policy "artisans_admin_all"
  on public.artisans for all
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

-- ─────────────────────────────────────────────────────────────
-- Productos
-- ─────────────────────────────────────────────────────────────
create table public.products (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid not null references public.artisans(id) on delete cascade,
  category_id text references public.categories(id),
  slug text unique not null,
  name jsonb not null,
  craft_label jsonb,                 -- etiqueta específica del oficio (catL)
  blurb jsonb,
  tradition jsonb,
  technique jsonb,
  materials jsonb,
  region text,
  price text,                        -- precio referencial "S/ 420"
  palette text[] not null default '{}',
  motif text not null default 'rombos',
  images text[] not null default '{}',
  status public.content_status not null default 'pending',
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;

create policy "products_select_public"
  on public.products for select using (status = 'approved');
create policy "products_select_own"
  on public.products for select
  using (exists (select 1 from public.artisans a
                 where a.id = artisan_id and a.owner_id = auth.uid()));
create policy "products_insert_own"
  on public.products for insert
  with check (exists (select 1 from public.artisans a
                      where a.id = artisan_id and a.owner_id = auth.uid()));
create policy "products_update_own"
  on public.products for update
  using (exists (select 1 from public.artisans a
                 where a.id = artisan_id and a.owner_id = auth.uid()))
  with check (exists (select 1 from public.artisans a
                      where a.id = artisan_id and a.owner_id = auth.uid()));
create policy "products_delete_own"
  on public.products for delete
  using (exists (select 1 from public.artisans a
                 where a.id = artisan_id and a.owner_id = auth.uid()));
create policy "products_admin_all"
  on public.products for all
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

create index products_category_idx on public.products (category_id);
create index products_artisan_idx on public.products (artisan_id);

-- Permisos de tabla (la RLS de arriba es la que realmente restringe las filas).
grant select on public.categories to anon, authenticated;
grant select on public.artisans  to anon, authenticated;
grant select on public.products  to anon, authenticated;
grant insert, update, delete on public.artisans to authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert, update, delete on public.categories to authenticated;

-- ═════════════════════════════════════════════════════════════
-- SEMILLA: contenido inicial (del prototipo de diseño)
-- ═════════════════════════════════════════════════════════════

insert into public.categories (id, label, sort_order) values
  ('textil',   jsonb_build_object('es', $$Textilería$$,      'en', $$Textiles$$),       1),
  ('tejido',   jsonb_build_object('es', $$Tejido$$,          'en', $$Weaving$$),        2),
  ('ceramica', jsonb_build_object('es', $$Cerámica$$,        'en', $$Pottery$$),        3),
  ('retablo',  jsonb_build_object('es', $$Retablo$$,         'en', $$Retablo$$),        4),
  ('mate',     jsonb_build_object('es', $$Mate burilado$$,   'en', $$Engraved gourd$$), 5),
  ('plateria', jsonb_build_object('es', $$Platería$$,        'en', $$Silverwork$$),     6),
  ('talla',    jsonb_build_object('es', $$Talla en madera$$, 'en', $$Woodcarving$$),    7);

insert into public.artisans (slug, name, role, region, quote, story, inspiration, value, palette, motif, status) values
('florencia-quispe-mamani', 'Florencia Quispe Mamani',
  jsonb_build_object('es', $$Maestra tejedora$$, 'en', $$Master weaver$$),
  'Chinchero, Cusco',
  jsonb_build_object('es', $$Cuando tejo, converso con mi abuela. Sus dibujos siguen vivos en mis manos.$$, 'en', $$When I weave, I talk with my grandmother. Her patterns are still alive in my hands.$$),
  jsonb_build_object('es', $$Florencia aprendió a tejer a los siete años, sentada junto a su madre en el telar de cintura. Hoy lidera una asociación de tejedoras en Chinchero que rescata tintes naturales que casi se perdieron con la llegada de la lana sintética.$$, 'en', $$Florencia learned to weave at seven, beside her mother at the backstrap loom. Today she leads a weavers’ association in Chinchero reviving natural dyes nearly lost to synthetic yarn.$$),
  jsonb_build_object('es', $$Su inspiración nace del paisaje del Valle Sagrado: las montañas, los ríos y las chacras que rodean su comunidad terminan convertidos en pallays.$$, 'en', $$Her inspiration springs from the Sacred Valley landscape — the mountains, rivers and fields around her community become pallays.$$),
  jsonb_build_object('es', $$Cada manto que vende sostiene a tres familias y financia talleres donde las niñas aprenden el oficio. Comprarle es mantener encendido un saber de cinco siglos.$$, 'en', $$Each mantle she sells supports three families and funds workshops where girls learn the craft. To buy from her keeps a five-century knowledge alight.$$),
  ARRAY['#22386b','#5d77b0','#E8B23A'], 'rombos', 'approved'),
('gerardo-chero-sandoval', 'Gerardo Chero Sandoval',
  jsonb_build_object('es', $$Alfarero$$, 'en', $$Potter$$),
  'Chulucanas, Piura',
  jsonb_build_object('es', $$El barro recuerda lo que fuimos. Yo solo le doy forma otra vez.$$, 'en', $$The clay remembers what we were. I just give it shape again.$$),
  jsonb_build_object('es', $$Gerardo es hijo y nieto de alfareros. De joven dejó el barro para buscar trabajo en la ciudad, pero volvió al pueblo decidido a recuperar la técnica del ahumado que sus abuelos casi olvidan.$$, 'en', $$Gerardo is the son and grandson of potters. As a young man he left clay to find city work, but returned determined to recover the smoke-firing technique his grandparents nearly forgot.$$),
  jsonb_build_object('es', $$Las formas de la cerámica Vicús que ve en los museos y las mujeres de su pueblo cargando cántaros son su punto de partida.$$, 'en', $$The forms of Vicús pottery he sees in museums and the women of his town carrying water jars are his starting point.$$),
  jsonb_build_object('es', $$Su taller emplea a seis vecinos y enseña a jóvenes en riesgo. Cada pieza es una denominación de origen que sostiene a todo un pueblo alfarero.$$, 'en', $$His workshop employs six neighbours and teaches at-risk youth. Each piece is a denomination of origin sustaining a whole potters’ town.$$),
  ARRAY['#7a3b22','#b56a3d','#EADBC6'], 'greca', 'approved'),
('mauro-aguilar-ataucusi', 'Mauro Aguilar Ataucusi',
  jsonb_build_object('es', $$Retablista$$, 'en', $$Retablo maker$$),
  'Ayacucho',
  jsonb_build_object('es', $$En una caja del tamaño de una mano cabe un pueblo entero con sus fiestas y sus penas.$$, 'en', $$In a box the size of a hand fits an entire village, with its festivals and its sorrows.$$),
  jsonb_build_object('es', $$Mauro proviene de una familia de retablistas ayacuchanos. Durante años retrató en sus cajas la vida campesina y también la memoria difícil de su región, convirtiendo el dolor en testimonio.$$, 'en', $$Mauro comes from a family of Ayacucho retablo makers. For years he portrayed peasant life — and his region’s difficult memory — turning pain into testimony.$$),
  jsonb_build_object('es', $$Las fiestas patronales, las cosechas y las costumbres del campo andino son el alma de su trabajo.$$, 'en', $$Patron-saint festivals, harvests and the customs of the Andean countryside are the soul of his work.$$),
  jsonb_build_object('es', $$Comprar un retablo es preservar una crónica viva del Perú y dar continuidad a un oficio reconocido como Patrimonio Cultural de la Nación.$$, 'en', $$Buying a retablo preserves a living chronicle of Peru and continues a craft recognised as Cultural Heritage of the Nation.$$),
  ARRAY['#a82b27','#d6694f','#F0C84E'], 'rombos', 'approved'),
('irma-poma-canchumani', 'Irma Poma Canchumani',
  jsonb_build_object('es', $$Buriladora de mates$$, 'en', $$Gourd engraver$$),
  'Cochas, Huancayo',
  jsonb_build_object('es', $$Cada mate que burilo es una página de la vida de mi valle.$$, 'en', $$Every gourd I engrave is a page from the life of my valley.$$),
  jsonb_build_object('es', $$Irma pertenece a una saga familiar de buriladores de Cochas. Aprendió a leer las calabazas antes que los libros y hoy lleva el oficio a ferias internacionales sin perder la voz campesina de sus relatos.$$, 'en', $$Irma belongs to a family lineage of Cochas engravers. She learned to read gourds before books, and now takes the craft to international fairs without losing the peasant voice of her stories.$$),
  jsonb_build_object('es', $$Las faenas agrícolas, los carnavales y las leyendas que escuchó de niña giran alrededor de cada mate.$$, 'en', $$Farm labours, carnivals and the legends she heard as a child spiral around every gourd.$$),
  jsonb_build_object('es', $$Su trabajo da ingresos a mujeres de su comunidad y mantiene vivo un arte de más de tres milenios. Cada compra es una historia que sigue contándose.$$, 'en', $$Her work gives income to women in her community and keeps a 3,000-year-old art alive. Each purchase is a story that keeps being told.$$),
  ARRAY['#7c4a1e','#b07d3a','#EAD7A6'], 'olas', 'approved'),
('segundo-vasquez-tafur', 'Segundo Vásquez Tafur',
  jsonb_build_object('es', $$Maestro filigranista$$, 'en', $$Filigree silversmith$$),
  'Cajamarca',
  jsonb_build_object('es', $$La paciencia es mi herramienta más fina; la plata solo obedece a quien sabe esperar.$$, 'en', $$Patience is my finest tool; silver obeys only those who know how to wait.$$),
  jsonb_build_object('es', $$Segundo empezó como aprendiz a los catorce años, barriendo el taller a cambio de mirar trabajar al maestro. Cuarenta años después dirige su propio taller y forma a la siguiente generación de plateros.$$, 'en', $$Segundo began as an apprentice at fourteen, sweeping the workshop in exchange for watching the master work. Forty years on he runs his own workshop and trains the next generation.$$),
  jsonb_build_object('es', $$Los encajes de las polleras de fiesta y las formas de la naturaleza cajamarquina guían sus diseños.$$, 'en', $$The lace of festival skirts and the forms of Cajamarca’s nature guide his designs.$$),
  jsonb_build_object('es', $$En un mundo de joyería industrial, Segundo defiende un oficio hecho a mano hilo por hilo. Cada pieza sostiene su taller y la enseñanza del arte.$$, 'en', $$In a world of mass jewellery, Segundo defends a craft made by hand, thread by thread. Each piece sustains his workshop and the teaching of the art.$$),
  ARRAY['#27514c','#5a8a82','#D2D9D0'], 'greca', 'approved'),
('roldan-pinedo', 'Roldán Pinedo — Shoyan Sheca',
  jsonb_build_object('es', $$Artista shipibo$$, 'en', $$Shipibo artist$$),
  'Pueblo Shipibo, Ucayali',
  jsonb_build_object('es', $$El kené no se inventa: se recibe en visión y se devuelve con las manos.$$, 'en', $$Kené is not invented: it is received in vision and returned through the hands.$$),
  jsonb_build_object('es', $$Roldán creció en una comunidad Shipibo-Konibo a orillas del Ucayali, escuchando los cantos de las mujeres que diseñan el kené. Hoy traduce ese lenguaje ancestral a la madera para que el mundo conozca la cosmovisión amazónica.$$, 'en', $$Roldán grew up in a Shipibo-Konibo community on the Ucayali, hearing the songs of the women who design kené. Today he translates that ancestral language into wood so the world may know the Amazonian worldview.$$),
  jsonb_build_object('es', $$El río, las plantas maestras y los diseños que, dice, aparecen en visión durante las ceremonias guían cada trazo.$$, 'en', $$The river, the master plants and the designs that, he says, appear in vision during ceremonies guide every line.$$),
  jsonb_build_object('es', $$Su arte protege el conocimiento de un pueblo amenazado por la deforestación. Comprarle es defender la Amazonía y su gente.$$, 'en', $$His art protects the knowledge of a people threatened by deforestation. To buy from him is to defend the Amazon and its people.$$),
  ARRAY['#1d6446','#4f9b6e','#E4B13C'], 'rombos', 'approved'),
('pedro-huatta-mamani', 'Pedro Huatta Mamani',
  jsonb_build_object('es', $$Maestro tejedor$$, 'en', $$Master weaver$$),
  'Isla de Taquile, Puno',
  jsonb_build_object('es', $$En Taquile el hombre que no sabe tejer aún no es un hombre completo.$$, 'en', $$On Taquile, a man who cannot weave is not yet a complete man.$$),
  jsonb_build_object('es', $$Pedro nació en la isla de Taquile, en pleno lago Titicaca, donde aprendió a tejer su primer chullo a los ocho años. Forma parte de la comunidad que logró que su arte textil fuera reconocido por la Unesco.$$, 'en', $$Pedro was born on Taquile Island, in Lake Titicaca, where he wove his first chullo at eight. He belongs to the community whose textile art earned UNESCO recognition.$$),
  jsonb_build_object('es', $$El lago, las estrellas del altiplano y el calendario agrícola de la isla se entretejen en sus mantas y fajas.$$, 'en', $$The lake, the highland stars and the island’s farming calendar are interwoven into his mantles and belts.$$),
  jsonb_build_object('es', $$En Taquile el textil es de toda la comunidad: las ventas se reparten con justicia. Cada compra sostiene una economía colectiva única en el Perú.$$, 'en', $$On Taquile, weaving belongs to the whole community: sales are shared fairly. Each purchase sustains a collective economy unique in Peru.$$),
  ARRAY['#9e3320','#d98a2b','#E9D24A'], 'olas', 'approved');

insert into public.products (artisan_id, category_id, slug, name, craft_label, blurb, tradition, technique, materials, region, price, palette, motif, status) values
((select id from public.artisans where slug = 'florencia-quispe-mamani'), 'textil', 'manto-wayta',
  jsonb_build_object('es', $$Manto Wayta$$, 'en', $$Wayta Mantle$$),
  jsonb_build_object('es', $$Textilería andina$$, 'en', $$Andean textiles$$),
  jsonb_build_object('es', $$Cada manto teje la memoria de una comunidad: sus líneas (pallay) narran ríos, montañas y cosechas del Valle Sagrado.$$, 'en', $$Each mantle weaves a community’s memory: its pallay lines narrate the rivers, mountains and harvests of the Sacred Valley.$$),
  jsonb_build_object('es', $$En Chinchero, el telar de cintura se hereda de madre a hija desde tiempos del Tahuantinsuyo. Tejer es escribir sin alfabeto: cada iconografía es un código que solo la comunidad sabe leer.$$, 'en', $$In Chinchero the backstrap loom passes from mother to daughter since the time of the Inca. To weave is to write without an alphabet — every motif is a code only the community can read.$$),
  jsonb_build_object('es', $$La fibra se hila a mano con la puchka, se tiñe con plantas e insectos y se teje durante semanas sin un solo nudo casual. Los colores nacen de la cochinilla, el índigo y la chilca.$$, 'en', $$The fibre is hand-spun on a puchka, dyed with plants and insects, and woven over weeks with no casual knot. Its colours are born of cochineal, indigo and chilca.$$),
  jsonb_build_object('es', $$Lana de alpaca · tintes naturales de cochinilla e índigo$$, 'en', $$Alpaca wool · natural cochineal & indigo dyes$$),
  'Chinchero, Cusco', 'S/ 420', ARRAY['#22386b','#5d77b0','#E8B23A'], 'rombos', 'approved'),
((select id from public.artisans where slug = 'florencia-quispe-mamani'), 'tejido', 'chullo-de-chinchero',
  jsonb_build_object('es', $$Chullo de Chinchero$$, 'en', $$Chinchero Chullo$$),
  jsonb_build_object('es', $$Tejido a palitos$$, 'en', $$Hand-knitting$$),
  jsonb_build_object('es', $$El gorro andino que abriga las alturas. Sus orejeras y borlas señalan la comunidad y el estado civil de quien lo lleva.$$, 'en', $$The Andean cap that shelters the highlands. Its earflaps and tassels signal the wearer’s community and marital status.$$),
  jsonb_build_object('es', $$Tradicionalmente tejido por hombres desde la infancia, el chullo es un rito de paso y un documento de identidad textil.$$, 'en', $$Traditionally knitted by men from childhood, the chullo is a rite of passage and a woven document of identity.$$),
  jsonb_build_object('es', $$Se teje con cinco agujas en punto fino, combinando hasta diez colores naturales en figuras de aves, lagos y estrellas.$$, 'en', $$Knitted on five fine needles, combining up to ten natural colours into birds, lakes and stars.$$),
  jsonb_build_object('es', $$Lana de alpaca hilada y teñida a mano$$, 'en', $$Hand-spun, hand-dyed alpaca wool$$),
  'Chinchero, Cusco', 'S/ 95', ARRAY['#9c2a63','#d56a9a','#F2C14E'], 'olas', 'approved'),
((select id from public.artisans where slug = 'gerardo-chero-sandoval'), 'ceramica', 'tinaja-de-chulucanas',
  jsonb_build_object('es', $$Tinaja de Chulucanas$$, 'en', $$Chulucanas Vessel$$),
  jsonb_build_object('es', $$Cerámica$$, 'en', $$Pottery$$),
  jsonb_build_object('es', $$El brillo negro sobre el barro claro es la firma de Chulucanas, herencia viva de las culturas Vicús y Tallán.$$, 'en', $$Glossy black over pale clay is the signature of Chulucanas, a living legacy of the Vicús and Tallán cultures.$$),
  jsonb_build_object('es', $$Esta cerámica recupera técnicas precolombinas de hace más de mil años, reconocida como denominación de origen del Perú.$$, 'en', $$This pottery revives pre-Columbian techniques over a thousand years old, now a Peruvian denomination of origin.$$),
  jsonb_build_object('es', $$Se modela con paleta y piedra, se decora en negativo cubriendo zonas con arcilla, y se ahúma con hojas de mango para fijar el negro brillante.$$, 'en', $$Shaped with paddle and stone, decorated in negative by masking areas with clay, then smoked with mango leaves to fix its glossy black.$$),
  jsonb_build_object('es', $$Arcilla local · engobe · ahumado con hoja de mango$$, 'en', $$Local clay · engobe · mango-leaf smoke firing$$),
  'Chulucanas, Piura', 'S/ 180', ARRAY['#7a3b22','#b56a3d','#EADBC6'], 'greca', 'approved'),
((select id from public.artisans where slug = 'mauro-aguilar-ataucusi'), 'retablo', 'retablo-fiesta-andina',
  jsonb_build_object('es', $$Retablo Fiesta Andina$$, 'en', $$Andean Festival Retablo$$),
  jsonb_build_object('es', $$Retablo ayacuchano$$, 'en', $$Ayacucho retablo$$),
  jsonb_build_object('es', $$Un altar portátil que abre sus puertas a un mundo en miniatura: fiestas, faenas y devociones del pueblo andino.$$, 'en', $$A portable altar that opens its doors onto a miniature world of festivals, labours and devotions of the Andes.$$),
  jsonb_build_object('es', $$Nacido de los cajones de San Marcos coloniales, el retablo se volvió crónica social del Perú profundo en manos de maestros ayacuchanos.$$, 'en', $$Born of colonial San Marcos boxes, the retablo became a social chronicle of rural Peru in the hands of Ayacucho masters.$$),
  jsonb_build_object('es', $$Cada figura se modela a mano en pasta, se pinta con pincel finísimo y se compone en escenas dentro de una caja de vivos colores.$$, 'en', $$Each figure is hand-modelled in paste, painted with the finest brush and arranged into scenes within a vividly coloured box.$$),
  jsonb_build_object('es', $$Madera · pasta de papa y yeso · anilinas$$, 'en', $$Wood · potato-and-gypsum paste · aniline paints$$),
  'Ayacucho', 'S/ 350', ARRAY['#a82b27','#d6694f','#F0C84E'], 'rombos', 'approved'),
((select id from public.artisans where slug = 'irma-poma-canchumani'), 'mate', 'mate-burilado-narrativo',
  jsonb_build_object('es', $$Mate Burilado Narrativo$$, 'en', $$Narrative Engraved Gourd$$),
  jsonb_build_object('es', $$Mate burilado$$, 'en', $$Engraved gourd$$),
  jsonb_build_object('es', $$Sobre la cáscara de una calabaza se talla todo un año del valle: la siembra, la cosecha y la fiesta, girando en espiral.$$, 'en', $$On a gourd’s shell a whole valley year is carved — sowing, harvest and festival, spiralling around it.$$),
  jsonb_build_object('es', $$El mate burilado tiene más de 3500 años en el Perú; en Cochas se convirtió en relato campesino que se lee girando la calabaza.$$, 'en', $$Engraved gourds span 3,500 years in Peru; in Cochas they became a peasant narrative read by turning the gourd.$$),
  jsonb_build_object('es', $$Con un buril se incide el dibujo y se quema con brasa de quinual para lograr los tonos sepias, del crema al marrón profundo.$$, 'en', $$A burin incises the drawing, then a quinual ember scorches it into sepia tones from cream to deep brown.$$),
  jsonb_build_object('es', $$Calabaza (mate) · buril · pirograbado$$, 'en', $$Gourd · burin · pyrography$$),
  'Cochas, Huancayo', 'S/ 140', ARRAY['#7c4a1e','#b07d3a','#EAD7A6'], 'olas', 'approved'),
((select id from public.artisans where slug = 'segundo-vasquez-tafur'), 'plateria', 'filigrana-de-cajamarca',
  jsonb_build_object('es', $$Filigrana de Cajamarca$$, 'en', $$Cajamarca Filigree$$),
  jsonb_build_object('es', $$Platería$$, 'en', $$Silverwork$$),
  jsonb_build_object('es', $$Hilos de plata tan finos como un cabello, enrollados en encajes que parecen tejidos antes que forjados.$$, 'en', $$Silver threads as fine as a hair, coiled into lace that seems woven rather than forged.$$),
  jsonb_build_object('es', $$La filigrana llegó con la Colonia y echó raíces en Cajamarca, donde se funde con motivos andinos en joyas de fiesta.$$, 'en', $$Filigree arrived with the colonial era and took root in Cajamarca, fused with Andean motifs into festive jewellery.$$),
  jsonb_build_object('es', $$La plata se estira en hilo, se enrolla con pinzas en espirales diminutas y se suelda pieza por pieza, sin moldes.$$, 'en', $$Silver is drawn into wire, coiled with tweezers into tiny spirals and soldered piece by piece, without moulds.$$),
  jsonb_build_object('es', $$Plata 950 trabajada en hilo$$, 'en', $$950 silver drawn into thread$$),
  'Cajamarca', 'S/ 520', ARRAY['#27514c','#5a8a82','#D2D9D0'], 'greca', 'approved'),
((select id from public.artisans where slug = 'roldan-pinedo'), 'talla', 'talla-kene-del-bosque',
  jsonb_build_object('es', $$Talla Kené del Bosque$$, 'en', $$Kené Forest Carving$$),
  jsonb_build_object('es', $$Talla en madera$$, 'en', $$Woodcarving$$),
  jsonb_build_object('es', $$El diseño kené del pueblo Shipibo-Konibo cubre la madera: un mapa visual del canto, el río y la visión.$$, 'en', $$The Shipibo-Konibo kené design covers the wood — a visual map of song, river and vision.$$),
  jsonb_build_object('es', $$Para los Shipibo, el kené es un lenguaje sagrado que une diseño, música y medicina; cada trazo es también un canto.$$, 'en', $$For the Shipibo, kené is a sacred language uniting design, music and medicine; every line is also a song.$$),
  jsonb_build_object('es', $$La pieza se talla en madera blanda y se entinta con cortezas y tierras siguiendo las líneas continuas del kené, sin levantar la mano.$$, 'en', $$Carved in soft wood and inked with barks and earths, following the continuous kené lines without lifting the hand.$$),
  jsonb_build_object('es', $$Madera de tornillo · pigmentos naturales shipibo$$, 'en', $$Tornillo wood · natural Shipibo pigments$$),
  'Pucallpa, Ucayali', 'S/ 260', ARRAY['#1d6446','#4f9b6e','#E4B13C'], 'rombos', 'approved'),
((select id from public.artisans where slug = 'pedro-huatta-mamani'), 'tejido', 'manta-de-taquile',
  jsonb_build_object('es', $$Manta de Taquile$$, 'en', $$Taquile Mantle$$),
  jsonb_build_object('es', $$Tejido en telar$$, 'en', $$Loom weaving$$),
  jsonb_build_object('es', $$Tejido frente al lago Titicaca, donde el arte textil fue declarado Patrimonio de la Humanidad por la Unesco.$$, 'en', $$Woven facing Lake Titicaca, where the textile art was declared a UNESCO Heritage of Humanity.$$),
  jsonb_build_object('es', $$En Taquile tejen hombres y mujeres por igual desde niños; las prendas comunican comunidad, cargo y estado civil.$$, 'en', $$On Taquile, men and women weave from childhood; garments communicate community, office and marital status.$$),
  jsonb_build_object('es', $$Se hila a mano, se tiñe con plantas de la isla y se teje en telar de cintura con calendarios agrícolas y aves como guía.$$, 'en', $$Hand-spun, dyed with island plants and woven on a backstrap loom guided by agricultural calendars and birds.$$),
  jsonb_build_object('es', $$Lana de oveja hilada a mano · telar de cintura$$, 'en', $$Hand-spun sheep wool · backstrap loom$$),
  'Isla de Taquile, Puno', 'S/ 230', ARRAY['#9e3320','#d98a2b','#E9D24A'], 'olas', 'approved');
