"use client";

import { useActionState } from "react";
import { saveProduct } from "@/app/panel/actions";
import type { FormState } from "@/lib/form-parse";
import type { Category } from "@/lib/catalog";
import type { OwnedProduct } from "@/lib/panel";
import { useT } from "@/components/language";
import {
  Field,
  BilingualField,
  MotifPicker,
  SectionTitle,
  Submit,
  ErrorNote,
  fieldWrap,
  sectionCard,
} from "@/components/panel/fields";
import { ImageUpload } from "@/components/panel/image-upload";

export function ProductForm({
  categories,
  product,
  action = saveProduct,
}: {
  categories: Category[];
  product?: OwnedProduct;
  action?: (prev: FormState, fd: FormData) => Promise<FormState>;
}) {
  const { tr } = useT();
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} style={sectionCard}>
      <ErrorNote message={state.error} />
      {product && <input type="hidden" name="id" defaultValue={product.id} />}

      <SectionTitle
        title="Datos de la pieza"
        subtitle="Lo básico para presentar tu artesanía. Escribe en español; el inglés es opcional."
        first
      />
      <BilingualField
        label="Nombre de la pieza"
        name="name"
        hint="El título que verá el público."
        defaultEs={product?.name?.es}
        defaultEn={product?.name?.en}
        placeholderEs="Ej. Manto Wayta"
      />

      <div
        className="rv-stack"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
      >
        <div style={fieldWrap}>
          <label
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.3px",
              color: "#7A6A5C",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
            htmlFor="category_id"
          >
            Categoría
          </label>
          <select
            id="category_id"
            name="category_id"
            defaultValue={product?.category_id ?? ""}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid rgba(42,26,18,0.18)",
              background: "#fff",
              fontFamily: "inherit",
              fontSize: 15,
            }}
          >
            <option value="">— Selecciona —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {tr(c.label)}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Precio referencial"
          name="price"
          defaultValue={product?.price}
          placeholder="Ej. S/ 420"
        />
      </div>

      <Field
        label="Región de origen"
        name="region"
        defaultValue={product?.region}
        placeholder="Ej. Chinchero, Cusco"
      />
      <BilingualField
        label="Etiqueta del oficio"
        name="craft_label"
        hint="Aparece como etiqueta sobre la foto."
        defaultEs={product?.craft_label?.es}
        defaultEn={product?.craft_label?.en}
        placeholderEs="Ej. Textilería andina"
      />

      <SectionTitle
        title="Su historia"
        subtitle="Lo que hace especial a esta pieza. Cuanto más cuentes, más conecta con quien la ve."
      />
      <BilingualField
        label="Descripción breve"
        name="blurb"
        textarea
        hint="Una o dos frases que enamoren a primera vista."
        defaultEs={product?.blurb?.es}
        defaultEn={product?.blurb?.en}
        placeholderEs="Ej. Cada manto teje la memoria de una comunidad…"
      />
      <BilingualField
        label="Materiales"
        name="materials"
        textarea
        hint="¿De qué está hecha?"
        defaultEs={product?.materials?.es}
        defaultEn={product?.materials?.en}
        placeholderEs="Ej. Lana de alpaca · tintes naturales de cochinilla"
      />
      <BilingualField
        label="La tradición"
        name="tradition"
        textarea
        hint="La historia detrás de la técnica."
        defaultEs={product?.tradition?.es}
        defaultEn={product?.tradition?.en}
        placeholderEs="Ej. En Chinchero el telar se hereda de madre a hija…"
      />
      <BilingualField
        label="La técnica"
        name="technique"
        textarea
        hint="¿Cómo se hace, paso a paso?"
        defaultEs={product?.technique?.es}
        defaultEn={product?.technique?.en}
        placeholderEs="Ej. La fibra se hila a mano con la puchka…"
      />

      <SectionTitle
        title="Fotos y publicación"
        subtitle="Sube dos fotos: la pieza sola y la pieza en uso o como decoración. Luego decide si ya está lista para el catálogo."
      />
      <ImageUpload
        folder="products"
        name="image"
        label="Foto principal (la pieza)"
        hint="La pieza sola, como referencia. Máx. 5 MB."
        initialUrl={product?.images?.[0]}
        aspect="4 / 5"
      />
      <ImageUpload
        folder="products"
        name="image_use"
        label="Foto en uso (opcional)"
        hint="La pieza en contexto: alguien usándola, o puesta como decoración. Máx. 5 MB."
        initialUrl={product?.images?.[1]}
        aspect="4 / 3"
      />
      <MotifPicker
        initialPalette={product?.palette}
        initialMotif={product?.motif}
        aspect="4 / 5"
      />

      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 14,
          color: "#3A2A1E",
          margin: "6px 0 22px",
        }}
      >
        <input
          type="checkbox"
          name="published"
          defaultChecked={product?.status === "approved"}
          style={{ width: 18, height: 18 }}
        />
        Publicar esta pieza (visible en el catálogo cuando tu taller esté
        aprobado)
      </label>

      <Submit label={product ? "Guardar cambios" : "Crear pieza"} />
    </form>
  );
}
