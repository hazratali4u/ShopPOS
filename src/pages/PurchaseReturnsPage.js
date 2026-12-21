import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { SUPPLIERS, formatPKR } from '../data/sampleData.js'

const INITIAL_RETURNS = [
  { id: 'PR-102', po: 'PO-502', date: '2026-12-19', supplier: 'FreshFoods Distributors', item: 'Cold Brew Coffee Bottle', qty: 6, amount: 2100, status: 'Approved' },
  { id: 'PR-101', po: 'PO-503', date: '2026-12-16', supplier: 'TechPoint Supplies', item: 'Thermal Receipt Paper (80mm)', qty: 2, amount: 3100, status: 'Pending' },
]

export default function PurchaseReturnsPage() {
  const [rows, setRows] = useState(INITIAL_RETURNS)
  const [supplier, setSupplier] = useState(SUPPLIERS[0].name)
  const [item, setItem] = useState('')
  const [qty, setQty] = useState(1)
  const [amount, setAmount] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    setRows((prev) => [
      { id: `PR-${103 + prev.length}`, po: 'PO-501', date: '2026-12-20', supplier, item: item.trim(), qty: Number(qty) || 1, amount: Number(amount) || 0, status: 'Pending' },
      ...prev,
    ])
    setItem('')
    setAmount('')
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Purchases / Purchase Orders" title="Purchase Returns" badge={`${rows.length} returns`} />

      <form className="ui-card" onSubmit={handleAdd}>
        <div className="ui-card-head"><h2>Log Return to Supplier</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="pr-sup">Supplier</label>
              <select id="pr-sup" className="ui-select" value={supplier} onChange={(e) => setSupplier(e.target.value)}>
                {SUPPLIERS.map((s) => <option key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="pr-item">Item Name</label>
              <input id="pr-item" className="ui-input" required placeholder="Product returned" value={item} onChange={(e) => setItem(e.target.value)} />
            </div>
            <div className="ui-field">
              <label htmlFor="pr-qty">Qty</label>
              <input id="pr-qty" type="number" min="1" className="ui-input" value={qty} onChange={(e) => setQty(e.target.value)} />
            </div>
            <div className="ui-field">
              <label htmlFor="pr-amt">Debit Amount (PKR)</label>
              <input id="pr-amt" type="number" min="0" required className="ui-input" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="ui-form-actions">
          <button type="submit" className="ui-btn ui-btn--primary">Save Return</button>
        </div>
      </form>

      <DataTable
        columns={[
          { key: 'id', label: 'Return #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'po', label: 'PO #', render: (r) => <span className="ui-code">{r.po}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'supplier', label: 'Supplier', render: (r) => <span className="ui-strong">{r.supplier}</span> },
          { key: 'item', label: 'Item' },
          { key: 'qty', label: 'Qty', align: 'right' },
          { key: 'amount', label: 'Amount', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.amount)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
