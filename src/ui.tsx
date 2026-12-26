import { useEffect, type ReactNode } from "react";

export const card = "flex flex-col divide-y divide-gray-300 rounded-2xl border border-gray-300 bg-card transition-shadow duration-75 hover:shadow-lg";
export const button = "cursor-pointer whitespace-nowrap rounded-full border border-gray-400 px-3 py-1 text-xs hover:bg-black/5";

export function Modal({ label, back, children }: { label: string; back: string; children: ReactNode }) {
  const close = () => location.replace(back);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") location.replace(back); };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", onKey); };
  }, [back]);
  return (
    <div className="fixed inset-0 z-10 grid place-items-center bg-black/50 p-4" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-paper lg:max-w-4xl">
        {children}
        <div className="px-5 pb-6 sm:px-8"><button autoFocus onClick={close} className={`${button} sm:px-5 sm:py-2 sm:text-sm`}>Close</button></div>
      </div>
    </div>
  );
}