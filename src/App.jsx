import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CashRegisterPage from './pages/CashRegisterPage'
import HistoryPage from './pages/HistoryPage'
import DayDetailPage from './pages/DayDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CashRegisterPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/history/:dayKey" element={<DayDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}