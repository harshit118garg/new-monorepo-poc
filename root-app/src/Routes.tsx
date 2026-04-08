import { Routes as AppRoutes, Route } from 'react-router'
import ArrestMemo from './pages/arrest-memo/arrest-memo'

export default function Routes() {
  return (
    <AppRoutes>
      <Route path="/arrestmemo" element={<ArrestMemo />} />
      <Route path="/about" element={<h1>About</h1>} />
    </AppRoutes>
  )
}
