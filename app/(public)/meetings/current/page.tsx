import type { Metadata } from "next";
import MeetingDetail from "@/components/meetings/MeetingDetail";
import { getTodayInMountainTime } from "@/lib/date-utils";
import { getUpcomingMeeting } from "@/lib/meetings-db";

export const metadata: Metadata = {
  title: "Reunión actual",
  description:
    "Consulta los detalles de la próxima reunión sacramental, incluidos discursantes, himnos, asuntos del barrio y anuncios.",
};

export default async function CurrentMeetingPage() {
  const upcomingMeeting = await getUpcomingMeeting(getTodayInMountainTime());

  if (!upcomingMeeting) {
    return (
      <main>
        <h1 className="mb-6 text-3xl font-bold">Reunión actual</h1>
        <p>No hay ninguna reunión programada actualmente.</p>
      </main>
    );
  }

  return (
    <main>
      <h1 className="mb-6 text-3xl font-bold">Reunión actual</h1>
      <MeetingDetail meeting={upcomingMeeting} />
    </main>
  );
}
