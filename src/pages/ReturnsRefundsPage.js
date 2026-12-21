import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { RETURNS, formatPKR } from '../data/sampleData.js'

export default function ReturnsRefundsPage() {
  const [rows, setRows] = useState(RETURNS)
  const [invoice, setInvoice] = useState('')
  const [item, setItem] = useState('')
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('Damaged item')
  const [showForm, setShowForm] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    setRows((prev) => [
      {
        id: `RET-${305 + prev.length}`,
        invoice: invoice.trim() || 'INV-1048',
        date: '2026-12-20',
        customer: 'Walk-in Customer',
        item: item.trim(),
        qty: 1,
        amount: Number(amount) || 0,
        reason,
        status: 'Pending',
      },
      ...prev,
    ])
    setInvoice('')
    setItem('')
    setAmount('')
    setShowForm(false)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales / Invoices" title="Returns & Refunds" badge={`${rows.length} entries`}>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? 'Close Form' : 'New Return'}
        </button>
      </PageHeader>

      {showForm && (
        <form className="ui-card" onSubmit={handleAdd}>
          <div className="ui-card-head"><h2>Log Return / Refund</h2></div>
          <div className="ui-card-body">
            <div className="ui-form-grid">
              <div className="ui-field">
                <label htmlFor="ret-inv">Invoice #</label>
                <input id="ret-inv" className="ui-input" required placeholder="INV-1048" value={invoice} onChange={(e) => setInvoice(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="ret-item">Product Name</label>
                <input id="ret-item" className="ui-input" required placeholder="e.g. Green Tea" value={item} onChange={(e) => setItem(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="ret-amt">Refund Amount (PKR)</label>
                <input id="ret-amt" className="ui-input" type="number" min="0" required value={amount} onChange={(e) => setAmount(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="ret-reason">Reason</label>
                <select id="ret-reason" className="ui-select" value={reason} onChange={(e) => setReason(e.target.value)}>
                  <option>Damaged item</option>
                  <option>Wrong size</option>
                  <option>Customer exchange</option>
                  <option>Expired batch</option>
                </select>
              </div>
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="button" className="ui-btn ui-btn--secondary" onClick={() => setShowForm(false)}>Cancel</button>
            <button type="submit" className="ui-btn ui-btn--primary">Submit Return</button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'id', label: 'Return #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'invoice', label: 'Invoice', render: (r) => <span className="ui-code">{r.invoice}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'customer', label: 'Customer' },
          { key: 'item', label: 'Item', render: (r) => <span className="ui-strong">{r.item}</span> },
          { key: 'qty', label: 'Qty', align: 'right' },
          { key: 'amount', label: 'Refund', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.amount)}</strong> },
          { key: 'reason', label: 'Reason' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
