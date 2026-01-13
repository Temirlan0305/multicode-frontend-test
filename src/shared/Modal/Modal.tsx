import type { ReactNode } from 'react'

const Modal = ({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
})  => {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-white p-4 shadow-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-black hover:bg-gray-100"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}


export { Modal }

