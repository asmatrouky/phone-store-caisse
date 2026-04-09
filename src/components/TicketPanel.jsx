import { formatCurrency } from '../utils/currency'

export default function TicketPanel({
  items,
  onRemove,
  onClear,
  onSave,
  total,
  saving,
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <h2 className="mb-4 text-2xl font-bold">Ticket en cours</h2>

      <div className="mb-4 space-y-3">
        {items.length === 0 && (
          <p className="text-gray-500">Aucun article ajouté.</p>
        )}

        {items.map((item) => (
          <div
            key={item.localId}
            className="flex items-center justify-between rounded-xl border p-3"
          >
            <div>
              <div className="font-semibold">{item.label}</div>
              <div className="text-sm text-gray-500">{item.category}</div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold">{formatCurrency(item.total_price)}</span>
              <button
                onClick={() => onRemove(item.localId)}
                className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4 rounded-xl bg-gray-100 p-4 text-2xl font-bold">
        Total : {formatCurrency(total)}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={onClear}
          className="rounded-xl bg-gray-200 p-3 font-semibold"
        >
          Vider
        </button>

        <button
          onClick={onSave}
          disabled={saving}
          className="rounded-xl bg-green-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}