"use client";

import { useActionState } from "react";
import { saveArtisanProfile } from "@/app/panel/actions";
import type { FormState } from "@/lib/form-parse";
import type { OwnedArtisan } from "@/lib/panel";
import {
  Field,
  BilingualField,
  MotifPicker,
  SectionTitle,
  Submit,
  ErrorNote,
  sectionCard,
} from "@/components/panel/fields";
import { ImageUpload } from "@/components/panel/image-upload";

export function ArtisanForm({
  artisan,
  action = saveArtisanProfile,
  id,
}: {
  artisan?: OwnedArtisan;
  action?: (prev: FormState, fd: FormData) => Promise<FormState>;
  id?: string;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} style={sectionCard}>
      <ErrorNote message={state.error} />
      {id && <input type="hidden" name="id" defaultValue={id} />}

      <SectionTitle
        title="Sobre ti"
        subtitle="Empecemos por lo esencial. Solo el nombre y la región son obligatorios; el resto lo puedes completar cuando quieras."
        first
      />
      <Field
        label="¿Cómo te llamas o cómo se llama tu taller?"
        name="name"
        defaultValue={artisan?.name}
        placeholder="Ej. Florencia Quispe Mamani"
        required
      />
      <Field
        label="¿De dónde eres?"
        name="region"
        defaultValue={artisan?.region}
        placeholder="Ej. Chinchero, Cusco"
        required
      />
      <Field
        label="Tu WhatsApp (para que te contacten directo)"
        name="whatsapp"
        defaultValue={artisan?.whatsapp}
        placeholder="Ej. 51987654321 — con código de país"
      />
      <BilingualField
        label="Tu oficio"
        name="role"
        hint="¿A qué te dedicas? Aparece junto a tu nombre."
        defaultEs={artisan?.role?.es}
        defaultEn={artisan?.role?.en}
        placeholderEs="Ej. Maestra tejedora"
        placeholderEn="Ej. Master weaver"
      />

      <SectionTitle
        title="Tu historia"
        subtitle="Cuéntale al mundo qué hace única tu artesanía. Escribe en español; el inglés es opcional."
      />
      <BilingualField
        label="Una frase tuya"
        name="quote"
        textarea
        hint="Algo corto que te represente."
        defaultEs={artisan?.quote?.es}
        defaultEn={artisan?.quote?.en}
        placeholderEs="Ej. Cuando tejo, converso con mi abuela."
      />
      <BilingualField
        label="Tu historia"
        name="story"
        textarea
        hint="¿Cómo empezaste? ¿Quién te enseñó el oficio?"
        defaultEs={artisan?.story?.es}
        defaultEn={artisan?.story?.en}
        placeholderEs="Ej. Aprendí a tejer a los siete años, junto a mi madre…"
      />
      <BilingualField
        label="Tu inspiración"
        name="inspiration"
        textarea
        hint="¿De dónde salen tus diseños y colores?"
        defaultEs={artisan?.inspiration?.es}
        defaultEn={artisan?.inspiration?.en}
        placeholderEs="Ej. Las montañas y ríos del Valle Sagrado…"
      />
      <BilingualField
        label="El valor de tu trabajo"
        name="value"
        textarea
        hint="¿Por qué vale la pena comprarte a ti?"
        defaultEs={artisan?.value?.es}
        defaultEn={artisan?.value?.en}
        placeholderEs="Ej. Cada pieza sostiene a tres familias de mi comunidad…"
      />

      <SectionTitle
        title="Tu imagen"
        subtitle="Sube una foto tuya o de tu taller y elige los colores que te representan. Si no subes foto, usaremos un patrón con tus colores."
      />
      <ImageUpload
        folder="artisans"
        name="photo_url"
        initialUrl={artisan?.photo_url}
        aspect="1 / 1"
      />
      <MotifPicker
        initialPalette={artisan?.palette}
        initialMotif={artisan?.motif}
        aspect="1 / 1"
      />

      <div style={{ marginTop: 8 }}>
        <Submit label={artisan ? "Guardar cambios" : "Crear mi taller"} />
      </div>
    </form>
  );
}
