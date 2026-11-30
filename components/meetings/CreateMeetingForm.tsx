"use client";

import { useActionState } from "react";
import { createMeeting, type FormState } from "@/lib/actions";
import MeetingForm from "./MeetingForm";

const initialState: FormState = {
  message: "",
  errors: {},
};

export default function CreateMeetingForm() {
  const [state, formAction, isPending] = useActionState(
    createMeeting,
    initialState,
  );

  return (
    <MeetingForm
      action={formAction}
      state={state}
      isPending={isPending}
      title="Crear reunión sacramental"
      subtitle="Ingresa los detalles de la reunión sacramental."
      submitLabel="Crear reunión"
      pendingLabel="Creando…"
    />
  );
}
