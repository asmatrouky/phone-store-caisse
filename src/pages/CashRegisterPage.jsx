import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductButton from '../components/ProductButton'
import AmountModal from '../components/AmountModal'
import OptionModal from '../components/OptionModal'
import TicketPanel from '../components/TicketPanel'
import { PRODUCTS } from '../data'
import { createTransaction } from '../services/transactions'

function buildItem(label, category, price) {
  return {
    localId: crypto.randomUUID(),
    label,
    category,
    unit_price: Number(price),
    quantity: 1,
    total_price: Number(price),
  }
}

export default function CashRegisterPage() {
  const [items, setItems] = useState([])
  const [saving, setSaving] = useState(false)
  const [amountModalOpen, setAmountModalOpen] = useState(false)
  const [selectedCustomProduct, setSelectedCustomProduct] = useState(null)
  const [optionModalOpen, setOptionModalOpen] = useState(false)
  const [selectedOptionsProduct, setSelectedOptionsProduct] = useState(null)
  const navigate = useNavigate()

  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.total_price), 0),
    [items]
  )

  const handleProductClick = (product) => {
    if (product.type === 'fixed') {
      setItems((prev) => [
        ...prev,
        buildItem(product.label, product.category, product.price),
      ])
      return
    }

    if (product.type === 'custom') {
      setSelectedCustomProduct(product)
      setAmountModalOpen(true)
      return
    }

    if (product.type === 'options') {
      setSelectedOptionsProduct(product)
      setOptionModalOpen(true)
    }
  }

  const handleConfirmCustomAmount = (amount) => {
    if (!selectedCustomProduct) return

    setItems((prev) => [
      ...prev,
      buildItem(selectedCustomProduct.label, selectedCustomProduct.category, amount),
    ])

    setAmountModalOpen(false)
    setSelectedCustomProduct(null)
  }

  const handleSelectOption = (option) => {
    if (!selectedOptionsProduct) return

    setItems((prev) => [
      ...prev,
      buildItem(option.label, selectedOptionsProduct.category, option.price),
    ])

    setOptionModalOpen(false)
    setSelectedOptionsProduct(null)
  }

  const handleRemove = (localId) => {
    setItems((prev) => prev.filter((item) => item.localId !== localId))
  }

  const handleClear = () => {
    setItems([])
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await createTransaction(items)
      alert('Transaction enregistrée avec succès.')
      setItems([])
    } catch (error) {
      console.error(error)
      alert("Erreur lors de l'enregistrement.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen p-4">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Caisse Phone Store</h1>

        <button
          onClick={() => navigate('/history')}
          className="rounded-xl bg-black px-4 py-3 font-semibold text-white"
        >
          Voir l’historique
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PRODUCTS.map((product) => (
            <ProductButton
              key={product.label}
              label={product.label}
              onClick={() => handleProductClick(product)}
            />
          ))}
        </div>

        <TicketPanel
          items={items}
          total={total}
          onRemove={handleRemove}
          onClear={handleClear}
          onSave={handleSave}
          saving={saving}
        />
      </div>

      <AmountModal
        open={amountModalOpen}
        title="Montant de la réparation"
        onClose={() => {
          setAmountModalOpen(false)
          setSelectedCustomProduct(null)
        }}
        onConfirm={handleConfirmCustomAmount}
      />

      <OptionModal
        open={optionModalOpen}
        title="Choisissez un accessoire"
        options={selectedOptionsProduct?.options || []}
        onClose={() => {
          setOptionModalOpen(false)
          setSelectedOptionsProduct(null)
        }}
        onSelect={handleSelectOption}
      />
    </div>
  )
}