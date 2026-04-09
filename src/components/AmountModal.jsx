import { useState } from 'react'

export default function AmountModal({ open, title, onClose, onConfirm }) {
  const [amount, setAmount] = useState('')

  if (!open) return null

  const handleConfirm = () => {
    const value = Number(amount)
    if (!value || value <= 0) return
    onConfirm(value)
    setAmount('')
  }

  const handleClose = () => {
    setAmount('')
    onClose()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-xl font-bold">{title}</h2>

        <input
          type="number"
          step="0.01"
          placeholder="Entrez le montant"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mb-4 w-full rounded-xl border p-3"
        />

        <div className="flex gap-3">
          <button
            onClick={handleClose}
            className="flex-1 rounded-xl bg-gray-200 p-3 font-semibold"
          >
            Annuler
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 rounded-xl bg-green-600 p-3 font-semibold text-white"
          >
            Valider
          </button>
        </div>
      </div>
    </div>
  )
}