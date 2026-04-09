import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getTransactionItemsByDay } from '../services/transactions'
import { formatCurrency } from '../utils/currency'
import { formatDateTime } from '../utils/date'

export default function DayDetailPage() {
  const { dayKey } = useParams()
  const navigate = useNavigate()
  const [transactions, setTransactions] = useState([])
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const data = await getTransactionItemsByDay(dayKey)
        setTransactions(data.transactions)
        setItems(data.items)
      } catch (error) {
        console.error(error)
      }
    }

    load()
  }, [dayKey])

  const total = useMemo(
    () => transactions.reduce((sum, tx) => sum + Number(tx.total), 0),
    [transactions]
  )

  return (
    <div className="min-h-screen p-4 print:bg-white">
      <div className="mb-6 flex flex-wrap gap-3 print:hidden">
        <button
          onClick={() => navigate('/history')}
          className="rounded-xl bg-black px-4 py-3 font-semibold text-white"
        >
          Retour
        </button>

        <button
          onClick={() => window.print()}
          className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white"
        >
          Imprimer
        </button>
      </div>

      <h1 className="mb-4 text-3xl font-bold">Détail du {dayKey}</h1>
      <div className="mb-6 text-2xl font-bold text-green-700">
        Total journée : {formatCurrency(total)}
      </div>

      <div className="space-y-4">
        {transactions.map((tx) => {
          const txItems = items.filter((item) => item.transaction_id === tx.id)

          return (
            <div key={tx.id} className="rounded-2xl bg-white p-5 shadow">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-bold">{formatDateTime(tx.created_at)}</div>
                <div className="text-xl font-bold">{formatCurrency(tx.total)}</div>
              </div>

              <div className="space-y-2">
                {txItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border p-3"
                  >
                    <div>
                      <div className="font-semibold">{item.label}</div>
                      <div className="text-sm text-gray-500">{item.category}</div>
                    </div>
                    <div className="font-bold">{formatCurrency(item.total_price)}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}