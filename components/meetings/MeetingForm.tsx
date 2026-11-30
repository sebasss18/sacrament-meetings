"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { FormState } from "@/lib/actions";
import type { CallingItem, SacramentMeeting } from "@/lib/types";
import {
  AddButton,
  Field,
  PageHeader,
  Section,
  SelectWrapper,
  actionBarClass,
  cardInputClass,
  dateInputClass,
  inputClass,
  primaryButtonClass,
  secondaryButtonClass,
  selectClass,
} from "./ui";

type Speaker = {
  id: number;
  name: string;
  topic: string;
  type: SacramentMeeting["speakers"][number]["type"];
};

type Calling = CallingItem & { id: number };

type Hymn = { number: number; title: string };

interface MeetingFormProps {
  action: (payload: FormData) => void;
  state: FormState;
  isPending: boolean;
  title: string;
  subtitle: string;
  submitLabel: string;
  pendingLabel: string;
  meeting?: SacramentMeeting;
  cancelHref?: string;
}

function HymnFields({
  prefix,
  hymn,
  errors,
  children,
}: {
  prefix: "opening" | "sacrament" | "closing";
  hymn?: Hymn;
  errors: FormState["errors"];
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
      <Field
        id={`${prefix}HymnNumber`}
        label="Número del himno"
        errors={errors?.[`${prefix}Hymn.number`]}
      >
        <input
          id={`${prefix}HymnNumber`}
          name={`${prefix}HymnNumber`}
          type="number"
          inputMode="numeric"
          min="1"
          required
          defaultValue={hymn?.number}
          aria-describedby={`${prefix}HymnNumber-error`}
          placeholder="p. ej., 85"
          className={inputClass}
        />
      </Field>

      <Field
        id={`${prefix}HymnTitle`}
        label="Título del himno"
        errors={errors?.[`${prefix}Hymn.title`]}
      >
        <input
          id={`${prefix}HymnTitle`}
          name={`${prefix}HymnTitle`}
          type="text"
          required
          defaultValue={hymn?.title}
          aria-describedby={`${prefix}HymnTitle-error`}
          placeholder="Escribe el título del himno"
          className={inputClass}
        />
      </Field>

      {children}
    </div>
  );
}

export default function MeetingForm({
  action,
  state,
  isPending,
  title,
  subtitle,
  submitLabel,
  pendingLabel,
  meeting,
  cancelHref,
}: MeetingFormProps) {
  const [speakers, setSpeakers] = useState<Speaker[]>(() =>
    (meeting?.speakers ?? []).map((speaker, index) => ({
          id: index,
          name: speaker.name,
          topic: speaker.topic,
          type: speaker.type,
        })),
  );
  const nextId = useRef(speakers.length);

  const [callings, setCallings] = useState<Calling[]>(() =>
    (meeting?.callings ?? []).map((calling, index) => ({
      id: index,
      type: calling.type,
      name: calling.name,
      position: calling.position,
    })),
  );
  const nextCallingId = useRef(callings.length);

  const updateSpeaker = <K extends keyof Speaker>(
    id: number,
    field: K,
    value: Speaker[K],
  ) =>
    setSpeakers((current) =>
      current.map((speaker) =>
        speaker.id === id ? { ...speaker, [field]: value } : speaker,
      ),
    );

  const addSpeaker = () =>
    setSpeakers((current) => [
      ...current,
      { id: nextId.current++, name: "", topic: "", type: "speaker" },
    ]);

  const removeSpeaker = (id: number) =>
    setSpeakers((current) => current.filter((speaker) => speaker.id !== id));

  const updateCalling = <K extends keyof Calling>(
    id: number,
    field: K,
    value: Calling[K],
  ) =>
    setCallings((current) =>
      current.map((calling) =>
        calling.id === id ? { ...calling, [field]: value } : calling,
      ),
    );

  const addCalling = () =>
    setCallings((current) => [
      ...current,
      { id: nextCallingId.current++, type: "release", name: "", position: "" },
    ]);

  const removeCalling = (id: number) =>
    setCallings((current) => current.filter((calling) => calling.id !== id));

  return (
    <form action={action} className="mx-auto w-full max-w-3xl space-y-5">
      <PageHeader eyebrow={subtitle} title={title} />

      {state.message && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.message}
        </p>
      )}

      <Section
        step={1}
        title="Información de la reunión"
        description="Fecha, tipo y quiénes participan en la dirección."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="date" label="Fecha" errors={state.errors?.date}>
            <input
              id="date"
              name="date"
              type="date"
              required
              defaultValue={meeting?.date}
              aria-describedby="date-error"
              className={dateInputClass}
            />
          </Field>

          <Field
            id="attendance"
            label="Asistencia"
            errors={state.errors?.attendance}
          >
            <input
              id="attendance"
              name="attendance"
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              defaultValue={meeting?.attendance ?? ""}
              aria-describedby="attendance-error"
              className={inputClass}
            />
          </Field>

          <Field
            id="meetingType"
            label="Tipo de reunión"
            errors={state.errors?.meetingType}
          >
            <SelectWrapper>
              <select
                id="meetingType"
                name="meetingType"
                required
                defaultValue={meeting?.meetingType ?? ""}
                aria-describedby="meetingType-error"
                className={`${inputClass} ${selectClass}`}
              >
                <option value="">Selecciona un tipo</option>
                <option value="testimony">De testimonios</option>
                <option value="regular">Regular</option>
                <option value="stake">De estaca</option>
                <option value="general">General</option>
              </select>
            </SelectWrapper>
          </Field>

          <Field
            id="presiding"
            label="Preside"
            errors={state.errors?.presiding}
          >
            <input
              id="presiding"
              name="presiding"
              type="text"
              required
              defaultValue={meeting?.presiding}
              aria-describedby="presiding-error"
              placeholder="Nombre de quien preside"
              className={inputClass}
            />
          </Field>

          <Field
            id="conducting"
            label="Dirige"
            errors={state.errors?.conducting}
          >
            <input
              id="conducting"
              name="conducting"
              type="text"
              required
              defaultValue={meeting?.conducting}
              aria-describedby="conducting-error"
              placeholder="Nombre de quien dirige"
              className={inputClass}
            />
          </Field>

          <Field id="visitors" label="Visitantes">
            <input
              id="visitors"
              name="visitors"
              type="text"
              defaultValue={meeting?.visitors ?? ""}
              placeholder="Nombre de los visitantes"
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <Section
        step={2}
        title="Anuncios"
        description="Escribe un anuncio por línea."
      >
        <Field
          id="announcements"
          label="Anuncios"
          errors={state.errors?.announcements}
        >
          <textarea
            id="announcements"
            name="announcements"
            aria-describedby="announcements-error"
            rows={3}
            defaultValue={(meeting?.announcements ?? []).join("\n")}
            placeholder="Escribe los anuncios..."
            className={`${inputClass} resize-y`}
          />
        </Field>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field id="pianist" label="Pianista">
            <input
              id="pianist"
              name="pianist"
              type="text"
              defaultValue={meeting?.pianist ?? ""}
              placeholder="Nombre del pianista"
              className={inputClass}
            />
          </Field>

          <Field id="hymnDirector" label="Dirección de himnos">
            <input
              id="hymnDirector"
              name="hymnDirector"
              type="text"
              defaultValue={meeting?.hymnDirector ?? ""}
              placeholder="Nombre de quien dirige los himnos"
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <Section step={3} title="Inicio">
        <HymnFields
          prefix="opening"
          hymn={meeting?.openingHymn}
          errors={state.errors}
        >
          <Field
            id="openingPrayer"
            label="Oración inicial"
            errors={state.errors?.openingPrayer}
            className="sm:col-span-2"
          >
            <input
              id="openingPrayer"
              name="openingPrayer"
              type="text"
              required
              defaultValue={meeting?.openingPrayer}
              aria-describedby="openingPrayer-error"
              placeholder="Nombre de quien ofrecerá la oración"
              className={inputClass}
            />
          </Field>
        </HymnFields>
      </Section>

      <Section
        step={4}
        title="Asuntos del barrio"
        description="Escribe un asunto por línea."
      >
        <Field
          id="wardBusiness"
          label="Asuntos del barrio"
          errors={state.errors?.wardBusiness}
        >
          <textarea
            id="wardBusiness"
            name="wardBusiness"
            aria-describedby="wardBusiness-error"
            rows={3}
            defaultValue={meeting?.wardBusiness
              .map((business) => business.description)
              .join("\n")}
            placeholder="Escribe los asuntos del barrio..."
            className={`${inputClass} resize-y`}
          />
        </Field>

        <label
          htmlFor="stakeBusiness"
          className="mt-4 flex w-fit cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-slate-300 hover:bg-slate-100"
        >
          <input
            id="stakeBusiness"
            type="checkbox"
            name="stakeBusiness"
            value="true"
            defaultChecked={meeting?.stakeBusiness}
            aria-describedby="stakeBusiness-error"
            className="h-4 w-4 rounded border-slate-300 accent-slate-800"
          />
          Hay asuntos de la estaca
        </label>
        <div id="stakeBusiness-error" aria-live="polite">
          {state.errors?.stakeBusiness?.map((error) => (
            <p key={error} className="mt-1.5 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </Section>

      <Section
        step={5}
        title="Relevos y llamamientos"
        description="Opcional. Agrega los que se presentarán."
      >
        {callings.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            Aún no hay relevos ni llamamientos.
          </p>
        ) : (
          <ul className="space-y-3">
            {callings.map((calling, index) => (
              <li
                key={calling.id}
                className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition-shadow duration-300 hover:shadow-md sm:grid-cols-[9.5rem_1fr_1fr_auto] sm:items-center"
              >
                <div>
                  <label
                    htmlFor={`callingType-${calling.id}`}
                    className="sr-only"
                  >
                    Tipo
                  </label>
                  <SelectWrapper>
                    <select
                      id={`callingType-${calling.id}`}
                      name="callingType"
                      value={calling.type}
                      onChange={(event) =>
                        updateCalling(
                          calling.id,
                          "type",
                          event.target.value as Calling["type"],
                        )
                      }
                      className={`${cardInputClass} ${selectClass}`}
                    >
                      <option value="release">Relevo</option>
                      <option value="calling">Llamamiento</option>
                    </select>
                  </SelectWrapper>
                </div>

                <div>
                  <label
                    htmlFor={`callingName-${calling.id}`}
                    className="sr-only"
                  >
                    Nombre
                  </label>
                  <input
                    id={`callingName-${calling.id}`}
                    name="callingName"
                    type="text"
                    required
                    value={calling.name}
                    onChange={(event) =>
                      updateCalling(calling.id, "name", event.target.value)
                    }
                    placeholder="Nombre"
                    className={cardInputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`callingPosition-${calling.id}`}
                    className="sr-only"
                  >
                    Llamamiento
                  </label>
                  <input
                    id={`callingPosition-${calling.id}`}
                    name="callingPosition"
                    type="text"
                    required
                    value={calling.position}
                    onChange={(event) =>
                      updateCalling(calling.id, "position", event.target.value)
                    }
                    placeholder="Llamamiento"
                    className={cardInputClass}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeCalling(calling.id)}
                  aria-label={`Quitar relevo o llamamiento ${index + 1}`}
                  className="flex h-10 w-10 items-center justify-center justify-self-end rounded-xl text-lg text-slate-500 transition-all duration-300 hover:bg-red-50 hover:text-red-600 active:scale-95"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        {state.errors?.callings && (
          <div id="callings-error" aria-live="polite">
            {state.errors.callings.map((error) => (
              <p key={error} className="mt-1.5 text-sm text-red-600">
                {error}
              </p>
            ))}
          </div>
        )}

        <AddButton onClick={addCalling}>Agregar relevo o llamamiento</AddButton>
      </Section>

      <Section step={6} title="Sacramento">
        <HymnFields
          prefix="sacrament"
          hymn={meeting?.sacramentHymn}
          errors={state.errors}
        />
      </Section>

      <Section
        step={7}
        title="Discursantes"
        description="Opcional. En el orden en que participarán."
      >
        {speakers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No hay discursantes programados.
          </p>
        ) : (
          <ul className="space-y-4">
            {speakers.map((speaker, index) => (
              <li
                key={speaker.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition-shadow duration-300 hover:shadow-md sm:p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-3 font-semibold text-slate-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    Discursante {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeSpeaker(speaker.id)}
                    className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-red-50 hover:text-red-600 active:scale-95"
                  >
                    Quitar
                  </button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id={`speakerName-${speaker.id}`}
                    label="Nombre"
                    errors={state.errors?.[`speakers.${index}.name`]}
                  >
                    <input
                      id={`speakerName-${speaker.id}`}
                      name="speakerName"
                      type="text"
                      required
                      aria-describedby={`speakerName-${speaker.id}-error`}
                      value={speaker.name}
                      onChange={(event) =>
                        updateSpeaker(speaker.id, "name", event.target.value)
                      }
                      placeholder="Nombre del discursante"
                      className={cardInputClass}
                    />
                  </Field>

                  <Field
                    id={`speakerType-${speaker.id}`}
                    label="Tipo"
                    errors={state.errors?.[`speakers.${index}.type`]}
                  >
                    <SelectWrapper>
                      <select
                        id={`speakerType-${speaker.id}`}
                        name="speakerType"
                        aria-describedby={`speakerType-${speaker.id}-error`}
                        value={speaker.type}
                        onChange={(event) =>
                          updateSpeaker(
                            speaker.id,
                            "type",
                            event.target.value as Speaker["type"],
                          )
                        }
                        className={`${cardInputClass} ${selectClass}`}
                      >
                        <option value="speaker">Discursante</option>
                        <option value="musical-number">Número musical</option>
                      </select>
                    </SelectWrapper>
                  </Field>

                  <Field
                    id={`speakerTopic-${speaker.id}`}
                    label="Tema"
                    errors={state.errors?.[`speakers.${index}.topic`]}
                    className="sm:col-span-2"
                  >
                    <input
                      id={`speakerTopic-${speaker.id}`}
                      name="speakerTopic"
                      type="text"
                      required
                      aria-describedby={`speakerTopic-${speaker.id}-error`}
                      value={speaker.topic}
                      onChange={(event) =>
                        updateSpeaker(speaker.id, "topic", event.target.value)
                      }
                      placeholder="Tema del discursante"
                      className={cardInputClass}
                    />
                  </Field>
                </div>
              </li>
            ))}
          </ul>
        )}

        <AddButton onClick={addSpeaker}>Agregar discursante</AddButton>
      </Section>

      <Section step={8} title="Cierre">
        <HymnFields
          prefix="closing"
          hymn={meeting?.closingHymn}
          errors={state.errors}
        >
          <Field
            id="closingPrayer"
            label="Oración final"
            errors={state.errors?.closingPrayer}
            className="sm:col-span-2"
          >
            <input
              id="closingPrayer"
              name="closingPrayer"
              type="text"
              required
              defaultValue={meeting?.closingPrayer}
              aria-describedby="closingPrayer-error"
              placeholder="Nombre de quien ofrecerá la oración"
              className={inputClass}
            />
          </Field>
        </HymnFields>
      </Section>

      <div className={`${actionBarClass} sticky bottom-4 z-10`}>
        {cancelHref && (
          <Link href={cancelHref} className={secondaryButtonClass}>
            Cancelar
          </Link>
        )}

        <button
          type="submit"
          disabled={isPending}
          className={primaryButtonClass}
        >
          {isPending ? pendingLabel : submitLabel}
          {!isPending && (
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
