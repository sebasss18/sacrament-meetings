"use client";

import { useActionState } from "react";
import { deleteMeeting, type FormState } from "@/lib/actions";
import { dangerButtonClass } from "./ui";

interface DeleteMeetingProps {
  id: number;
}

const initialState: FormState = {
  message: "",
  errors: {},
};

export default function DeleteMeeting({ id }: DeleteMeetingProps) {
  const [state, formAction, isPending] = useActionState(
    async (_prevState: FormState | undefined) => {
      return deleteMeeting(id);
    },
    initialState,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!confirm("¿Seguro que deseas eliminar esta reunión?")) {
          event.preventDefault();
        }
      }}
      className="w-full sm:w-auto"
    >
      {state.message && (
        <p className="mb-2 text-sm text-red-600">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className={`${dangerButtonClass} w-full sm:w-auto`}
      >
        {isPending ? "Eliminando…" : "Eliminar"}
      </button>
    </form>
  );
}
