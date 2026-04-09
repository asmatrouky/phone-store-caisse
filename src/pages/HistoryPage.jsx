import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTransactions } from '../services/transactions'
import { formatCurrency } from '../utils/currency'
import { formatDay, getDayKey } from '../utils/date'

export default function HistoryPage() {
  const [transactions, setTransactions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      try {
        const data = await getTransactions()
        setTransactions(data)
      } catch (error) {
        console.error(error)
      }
    }

    load()
  }, [])

  const groupedDays = useMemo(() => {
    const groups = {}

    for (const tx of transactions) {
      const key = getDayKey(tx.created_at)

      if (!groups[key]) {
        groups[key] = {
          day: tx.created_at,
          total: 0,
          count: 0,
        }
      }

      groups[key].total += Number(tx.total)
      groups[key].count += 1
    }

    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]))
  }, [transactions])

  return (
    <div className="min-h-screen p-4">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Historique des journées</h1>

        <button
          onClick={() => navigate('/')}
          className="rounded-xl bg-black px-4 py-3 font-semibold text-white"
        >
          Retour caisse
        </button>
      </div>

      <div className="space-y-4">
        {groupedDays.map(([dayKey, group]) => (
          <button
            key={dayKey}
            onClick={() => navigate(`/history/${dayKey}`)}
            className="w-full rounded-2xl bg-white p-5 text-left shadow"
          >
            <div className="text-xl font-bold">{formatDay(group.day)}</div>
            <div className="mt-2 text-gray-600">{group.count} transaction(s)</div>
            <div className="mt-2 text-2xl font-bold text-green-700">
              {formatCurrency(group.total)}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}