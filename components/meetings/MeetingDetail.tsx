import type { ReactNode } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import DeleteMeeting from "./DeleteMeeting";
import type { CallingItem, SacramentMeeting } from "@/lib/types";
import { meetingTypeLabels, speakerTypeLabels } from "@/lib/labels";
import {
  PageHeader,
  Section,
  actionBarClass,
  primaryButtonClass,
} from "./ui";

interface MeetingDetailProps {
  meeting: SacramentMeeting;
}

const callingTypeLabels: Record<CallingItem["type"], string> = {
  release: "Relevo",
  calling: "Llamamiento",
};

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </dt>
      <dd className="mt-0.5 font-medium text-slate-800">{value}</dd>
    </div>
  );
}

function Hymn({ hymn }: { hymn: { number: number; title: string } }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <span className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-slate-800 px-2 text-sm font-semibold text-white">
        {hymn.number}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Himno
        </p>
        <p className="truncate font-medium text-slate-800">{hymn.title}</p>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ children }: { children: ReactNode }) {
  return <div className="space-y-3">{children}</div>;
}

export default async function MeetingDetail({ meeting }: MeetingDetailProps) {
  const session = await auth();

  const date = new Date(`${meeting.date}T00:00:00`).toLocaleDateString(
    "es-MX",
    { dateStyle: "long" },
  );

  const callings = meeting.callings ?? [];
  const announcements = meeting.announcements ?? [];
  const hasAnnouncements =
    announcements.length > 0 || meeting.pianist || meeting.hymnDirector;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <Link
        href="/meetings"
        className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-slate-900"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
        Volver a reuniones
      </Link>

      <PageHeader
        eyebrow={meetingTypeLabels[meeting.meetingType]}
        title={date}
        titleClassName="capitalize"
      >
        {meeting.attendance !== null && (
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white ring-1 ring-white/20">
            Asistencia: {meeting.attendance}
          </span>
        )}
      </PageHeader>

      <Section title="Dirección de la reunión">
        <dl className="grid gap-3 sm:grid-cols-2">
          <Detail label="Preside" value={meeting.presiding} />
          <Detail label="Dirige" value={meeting.conducting} />
          {meeting.visitors && (
            <Detail label="Visitantes" value={meeting.visitors} />
          )}
        </dl>
      </Section>

      {hasAnnouncements && (
        <Section title="Anuncios">
          {announcements.length > 0 && <BulletList items={announcements} />}
          {(meeting.pianist || meeting.hymnDirector) && (
            <dl
              className={`grid gap-3 sm:grid-cols-2 ${
                announcements.length > 0 ? "mt-5" : ""
              }`}
            >
              {meeting.pianist && (
                <Detail label="Pianista" value={meeting.pianist} />
              )}
              {meeting.hymnDirector && (
                <Detail
                  label="Dirección de himnos"
                  value={meeting.hymnDirector}
                />
              )}
            </dl>
          )}
        </Section>
      )}

      <Section title="Inicio">
        <Stack>
          <Hymn hymn={meeting.openingHymn} />
          <dl>
            <Detail label="Oración inicial" value={meeting.openingPrayer} />
          </dl>
        </Stack>
      </Section>

      {meeting.wardBusiness.length > 0 && (
        <Section title="Asuntos del barrio">
          <BulletList
            items={meeting.wardBusiness.map((item) => item.description)}
          />
        </Section>
      )}

      <Section title="Asuntos de la estaca">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
            meeting.stakeBusiness
              ? "bg-sky-50 text-sky-700 ring-1 ring-sky-200"
              : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
          }`}
        >
          {meeting.stakeBusiness ? "Sí" : "No"}
        </span>
      </Section>

      {callings.length > 0 && (
        <Section title="Relevos y llamamientos">
          <ul className="space-y-3">
            {callings.map((calling, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${
                    calling.type === "release"
                      ? "bg-slate-100 text-slate-600 ring-slate-200"
                      : "bg-sky-50 text-sky-700 ring-sky-200"
                  }`}
                >
                  {callingTypeLabels[calling.type]}
                </span>
                <p className="font-semibold text-slate-800">{calling.name}</p>
                <p className="text-slate-600">{calling.position}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Santa Cena">
        <Hymn hymn={meeting.sacramentHymn} />
      </Section>

      <Section title="Discursantes">
        {meeting.speakers.length > 0 ? (
          <ol className="relative space-y-3">
            {meeting.speakers.map((speaker, index) => (
              <li
                key={index}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-shadow duration-300 hover:shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
                  {index + 1}
                </span>

                <div className="min-w-0">
                  <p className="font-semibold text-slate-800">{speaker.name}</p>
                  <p className="mt-0.5 text-slate-600">{speaker.topic}</p>
                  <p className="mt-2 inline-flex rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                    {speakerTypeLabels[speaker.type]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-slate-500">No hay discursantes programados.</p>
        )}
      </Section>

      <Section title="Cierre">
        <Stack>
          <Hymn hymn={meeting.closingHymn} />
          <dl>
            <Detail label="Oración final" value={meeting.closingPrayer} />
          </dl>
        </Stack>
      </Section>

      {session?.user && (
        <div className={actionBarClass}>
          <DeleteMeeting id={meeting.id} />

          <Link
            href={`/meetings/${meeting.id}/edit`}
            className={primaryButtonClass}
          >
            Editar reunión
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
