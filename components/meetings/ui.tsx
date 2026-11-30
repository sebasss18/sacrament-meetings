import type { ReactNode } from "react";

export const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";
export const inputClass =
  "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-800 focus:bg-white focus:ring-2 focus:ring-sky-300/60";
export const cardInputClass = inputClass.replace("bg-slate-50", "bg-white");
export const dateInputClass = `${inputClass} block min-h-[2.75rem] min-w-0 max-w-full appearance-none text-left [&::-webkit-date-and-time-value]:min-h-[1.5em] [&::-webkit-date-and-time-value]:text-left`;
export const selectClass = "appearance-none cursor-pointer pr-10";
export const primaryButtonClass =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-slate-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-500 disabled:shadow-none";
export const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition-all duration-300 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2";
export const actionBarClass =
  "flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-end";
export const dangerButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-6 py-3 font-semibold text-red-600 transition-all duration-300 hover:border-red-300 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
export function SelectWrapper({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`group relative ${className}`}>
      {children}
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 transition-all duration-300 group-hover:text-slate-700 group-focus-within:rotate-180 group-focus-within:text-slate-800"
      >
        <path d="M5 7.5l5 5 5-5" />
      </svg>
    </div>
  );
}

export function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  return (
    <div id={id} aria-live="polite">
      {errors?.map((error) => (
        <p key={error} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      ))}
    </div>
  );
}

export function Field({
  id,
  label,
  errors,
  className = "",
  children,
}: {
  id: string;
  label: string;
  errors?: string[];
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      <FieldError id={`${id}-error`} errors={errors} />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  titleClassName = "",
  children,
}: {
  eyebrow: string;
  title: string;
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 p-6 text-white shadow-lg sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-400/20 blur-3xl" />
      <p className="relative text-xs font-semibold uppercase tracking-widest text-sky-200">
        {eyebrow}
      </p>
      <h1
        className={`relative mt-2 text-3xl font-bold tracking-tight ${titleClassName}`}
      >
        {title}
      </h1>
      {children && <div className="relative mt-4">{children}</div>}
    </header>
  );
}

export function Section({
  title,
  description,
  step,
  children,
}: {
  title: string;
  description?: string;
  step?: number;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <header className="mb-5 flex items-start gap-3">
        {step !== undefined ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
            {step}
          </span>
        ) : (
          <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-sky-400" />
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-tight text-slate-800">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-sm text-slate-500">{description}</p>
          )}
        </div>
      </header>
      {children}
    </section>
  );
}

export function AddButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 transition-all duration-300 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 active:scale-[0.99]"
    >
      <span className="text-lg leading-none transition-transform duration-300 group-hover:rotate-90">
        +
      </span>
      {children}
    </button>
  );
}
