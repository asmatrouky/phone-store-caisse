export default function ProductButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl bg-blue-600 p-4 text-left text-lg font-semibold text-white shadow hover:bg-blue-700"
    >
      {label}
    </button>
  )
}