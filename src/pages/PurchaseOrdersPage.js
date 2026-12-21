import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { PURCHASE_ORDERS, SUPPLIERS, formatPKR } from '../data/sampleData.js'

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState(PURCHASE_ORDERS)
  const [statusFilter, setStatusFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [supplier, setSupplier] = useState(SUPPLIERS[0].name)
  const [total, setTotal] = useState('')

  const rows = orders.filter((o) => statusFilter === 'All' || o.status === statusFilter)

  const handleCreate = (e) => {
    e.preventDefault()
    setOrders((prev) => [
      { id: `PO-${506 + prev.length}`, date: '2026-12-20', supplier, items: 3, orderedQty: 30, receivedQty: 0, total: Number(total) || 0, status: 'Ordered' },
      ...prev,
    ])
    setTotal('')
    setShowForm(false)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Purchases / Purchase Orders" title="All Orders" badge={`${rows.length} orders`}>
        <select className="ui-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option>Ordered</option>
          <option>Partial</option>
          <option>Received</option>
          <option>Cancelled</option>
        </select>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? 'Close' : 'New Order'}
        </button>
      </PageHeader>

      {showForm && (
        <form className="ui-card" onSubmit={handleCreate}>
          <div className="ui-card-head"><h2>Create Purchase Order</h2></div>
          <div className="ui-card-body">
            <div className="ui-form-grid">
              <div className="ui-field">
                <label htmlFor="po-supplier">Supplier</label>
                <select id="po-supplier" className="ui-select" value={supplier} onChange={(e) => setSupplier(e.target.value)}>
                  {SUPPLIERS.map((s) => <option key={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="ui-field">
                <label htmlFor="po-total">Estimated Total (PKR)</label>
                <input id="po-total" type="number" min="0" required className="ui-input" value={total} onChange={(e) => setTotal(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Create PO</button>
          </div>
        </form>
      )}

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total PO Value', value: formatPKR(rows.reduce((s, r) => s + r.total, 0)) },
          { label: 'Pending Deliveries', value: String(orders.filter((o) => o.status === 'Ordered' || o.status === 'Partial').length), tone: 'warn' },
          { label: 'Completed Orders', value: String(orders.filter((o) => o.status === 'Received').length) },
        ]}
      />

      <DataTable
        columns={[
          { key: 'id', label: 'PO #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'supplier', label: 'Supplier', render: (r) => <span className="ui-strong">{r.supplier}</span> },
          { key: 'orderedQty', label: 'Ordered', align: 'right' },
          { key: 'receivedQty', label: 'Received', align: 'right' },
          { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.total)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
