import { supabase } from './supabase'

export async function createTransaction(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Le ticket est vide.')
  }

  const total = items.reduce((sum, item) => sum + Number(item.total_price), 0)

  const { data: transaction, error: transactionError } = await supabase
    .from('transactions')
    .insert([{ total }])
    .select()
    .single()

  if (transactionError) {
    throw transactionError
  }

  const rows = items.map((item) => ({
    transaction_id: transaction.id,
    label: item.label,
    category: item.category,
    unit_price: item.unit_price,
    quantity: item.quantity,
    total_price: item.total_price,
  }))

  const { error: itemsError } = await supabase
    .from('transaction_items')
    .insert(rows)

  if (itemsError) {
    throw itemsError
  }

  return transaction
}

export async function getTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data
}

export async function getTransactionItemsByDay(dayKey) {
  const start = `${dayKey}T00:00:00`
  const end = `${dayKey}T23:59:59`

  const { data: transactions, error: txError } = await supabase
    .from('transactions')
    .select('*')
    .gte('created_at', start)
    .lte('created_at', end)
    .order('created_at', { ascending: false })

  if (txError) {
    throw txError
  }

  if (!transactions.length) {
    return { transactions: [], items: [] }
  }

  const ids = transactions.map((tx) => tx.id)

  const { data: items, error: itemsError } = await supabase
    .from('transaction_items')
    .select('*')
    .in('transaction_id', ids)

  if (itemsError) {
    throw itemsError
  }

  return { transactions, items }
}