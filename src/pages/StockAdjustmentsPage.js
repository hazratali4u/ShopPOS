import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { ADJUSTMENTS_LOG, POS_CATALOG } from '../data/sampleData.js'

export default function StockAdjustmentsPage() {
  const [logs, setLogs] = useState(ADJUSTMENTS_LOG)
  const [productId, setProductId] = useState(String(POS_CATALOG[0].id))
  const [type, setType] = useState('Increase')
  const [qty, setQty] = useState(1)
  const [reason, setReason] = useState('Stock count correction')

  const handleSubmit = (e) => {
    e.preventDefault()
    const item = POS_CATALOG.find((p) => String(p.id) === productId) ?? POS_CATALOG[0]
    setLogs((prev) => [
      {
        id: `ADJ-${92 + prev.length}`,
        date: '2026-12-20',
        sku: item.sku,
        product: item.name,
        type,
        qty: Number(qty) || 1,
        reason,
        by: 'Staff User',
      },
      ...prev,
    ])
    setQty(1)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory / Stock Control" title="Stock Adjustments" badge={`${logs.length} logs`} />

      <form className="ui-card" onSubmit={handleSubmit}>
        <div className="ui-card-head"><h2>Record Adjustment</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="adj-product">Product</label>
              <select id="adj-product" className="ui-select" value={productId} onChange={(e) => setProductId(e.target.value)}>
                {POS_CATALOG.map((p) => <option key={p.id} value={p.id}>{p.sku} — {p.name}</option>)}
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="adj-type">Adjustment Type</label>
              <select id="adj-type" className="ui-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option>Increase</option>
                <option>Decrease</option>
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="adj-qty">Quantity</label>
              <input id="adj-qty" type="number" min="1" className="ui-input" required value={qty} onChange={(e) => setQty(e.target.value)} />
            </div>
            <div className="ui-field">
              <label htmlFor="adj-reason">Reason</label>
              <select id="adj-reason" className="ui-select" value={reason} onChange={(e) => setReason(e.target.value)}>
                <option>Stock count correction</option>
                <option>Damaged items</option>
                <option>Expired batch</option>
                <option>Found during audit</option>
              </select>
            </div>
          </div>
        </div>
        <div className="ui-form-actions">
          <button type="submit" className="ui-btn ui-btn--primary">Apply Adjustment</button>
        </div>
      </form>

      <DataTable
        columns={[
          { key: 'id', label: 'Ref #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'product', label: 'Product', render: (r) => <span className="ui-strong">{r.product}</span> },
          { key: 'type', label: 'Type', render: (r) => <StatusBadge label={r.type} tone={statusTone(r.type)} /> },
          { key: 'qty', label: 'Qty', align: 'right', render: (r) => <strong>{r.type === 'Increase' ? `+${r.qty}` : `-${r.qty}`}</strong> },
          { key: 'reason', label: 'Reason' },
          { key: 'by', label: 'Updated By' },
        ]}
        rows={logs}
      />
    </section>
  )
}
