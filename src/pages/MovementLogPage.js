import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge } from '../components/PageWidgets.js'

const MOVEMENTS = [
  { id: 1, date: '2026-12-20 14:22', product: 'Organic Green Tea (25 Bags)', type: 'Sale', ref: 'INV-1048', qty: -2, balance: 42 },
  { id: 2, date: '2026-12-20 11:10', product: 'Dark Chocolate Bar (70%)', type: 'Adjustment', ref: 'ADJ-091', qty: -3, balance: 5 },
  { id: 3, date: '2026-12-19 16:45', product: 'Thermal Receipt Paper (80mm)', type: 'Purchase', ref: 'PO-503', qty: 20, balance: 86 },
  { id: 4, date: '2026-12-19 13:05', product: 'Thermal Receipt Paper (80mm)', type: 'Return', ref: 'RET-301', qty: 1, balance: 66 },
  { id: 5, date: '2026-12-18 17:30', product: 'Basmati Rice (5kg)', type: 'Sale', ref: 'INV-1046', qty: -4, balance: 0 },
]

export default function MovementLogPage() {
  const [filterType, setFilterType] = useState('All')
  const rows = MOVEMENTS.filter((m) => filterType === 'All' || m.type === filterType)

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports / Inventory Reports" title="Movement Log" badge={`${rows.length} entries`}>
        <select className="ui-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="All">All Movements</option>
          <option>Sale</option>
          <option>Purchase</option>
          <option>Return</option>
          <option>Adjustment</option>
        </select>
      </PageHeader>

      <DataTable
        columns={[
          { key: 'date', label: 'Timestamp', nowrap: true },
          { key: 'product', label: 'Product', render: (r) => <span className="ui-strong">{r.product}</span> },
          { key: 'type', label: 'Type', render: (r) => <StatusBadge label={r.type} tone={r.qty > 0 ? 'success' : 'warn'} /> },
          { key: 'ref', label: 'Ref #', render: (r) => <span className="ui-code">{r.ref}</span> },
          { key: 'qty', label: 'Change', align: 'right', render: (r) => <strong>{r.qty > 0 ? `+${r.qty}` : r.qty}</strong> },
          { key: 'balance', label: 'Balance', align: 'right' },
        ]}
        rows={rows}
      />
    </section>
  )
}
