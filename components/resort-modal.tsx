"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function ResortModal({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  function dismiss() {
    router.back();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      className="resort-modal fixed inset-0 m-auto h-dvh max-h-dvh w-full max-w-none overflow-hidden bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-[2px] sm:h-auto sm:max-h-[calc(100dvh_-_3rem)] sm:w-[calc(100%_-_3rem)] sm:max-w-6xl sm:rounded-[2rem]"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        ) {
          dismiss();
        }
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-end">
        <button
          type="button"
          aria-label="Close resort details"
          className="focus-ring pointer-events-auto mr-4 mt-4 grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-2xl leading-none text-slate-950 shadow-md transition hover:bg-slate-100"
          onClick={dismiss}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="h-full max-h-dvh overflow-y-auto overscroll-contain [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] sm:h-auto sm:max-h-[calc(100dvh_-_3rem)]">
        {children}
      </div>
    </dialog>
  );
}
