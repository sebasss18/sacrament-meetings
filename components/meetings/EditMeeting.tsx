"use client";

import { useActionState } from "react";
import { updateMeeting, type FormState } from "@/lib/actions";
import type { SacramentMeeting } from "@/lib/types";
import MeetingForm from "./MeetingForm";

interface EditMeetingProps {
  meeting: SacramentMeeting;
}

const initialState: FormState = {
  message: "",
  errors: {},
};

export default function EditMeeting({ meeting }: EditMeetingProps) {
  const [state, formAction, isPending] = useActionState(
    updateMeeting.bind(null, meeting.id),
    initialState,
  );

  return (
    <MeetingForm
      action={formAction}
      state={state}
      isPending={isPending}
      title="Editar reunión sacramental"
      subtitle="Actualiza los detalles de la reunión sacramental."
      submitLabel="Guardar cambios"
      pendingLabel="Actualizando…"
      meeting={meeting}
      cancelHref="/meetings"
    />
  );
}
