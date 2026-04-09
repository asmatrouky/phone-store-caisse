export default function OptionModal({ open, title, options, onClose, onSelect }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-xl font-bold">{title}</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {options.map((option) => (
            <button
              key={option.label}
              onClick={() => onSelect(option)}
              className="rounded-xl bg-blue-100 p-4 text-left font-semibold hover:bg-blue-200"
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-gray-200 p-3 font-semibold"
        >
          Fermer
        </button>
      </div>
    </div>
  )
}