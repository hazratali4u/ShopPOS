import { useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'
import { POS_CATALOG, formatPKR } from '../data/sampleData.js'

export default function NewQuotationPage() {
  const [customer, setCustomer] = useState('Usman Traders')
  const [validUntil, setValidUntil] = useState('2026-12-27')
  const [notes, setNotes] = useState('')
  const [selectedId, setSelectedId] = useState(String(POS_CATALOG[0].id))
  const [lines, setLines] = useState([
    { id: POS_CATALOG[0].id, name: POS_CATALOG[0].name, price: POS_CATALOG[0].price, qty: 2 },
  ])
  const [savedMsg, setSavedMsg] = useState('')

  const addLine = () => {
    const product = POS_CATALOG.find((p) => String(p.id) === selectedId)
    if (!product) return
    setLines((prev) => {
      const found = prev.find((l) => l.id === product.id)
      if (found) return prev.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l))
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }]
    })
  }

  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0)

  const handleSave = (e) => {
    e.preventDefault()
    setSavedMsg(`Quotation draft prepared for ${customer} (${formatPKR(total)}).`)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales / Quotations" title="New Quotation" />
      {savedMsg && <div className="ui-notice">{savedMsg}</div>}

      <form className="ui-card" onSubmit={handleSave}>
        <div className="ui-card-head"><h2>Quotation Details</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="qt-customer">Customer</label>
              <select id="qt-customer" className="ui-select" value={customer} onChange={(e) => setCustomer(e.target.value)}>
                <option>Usman Traders</option>
                <option>Green Valley Cafe</option>
                <option>Zainab Mart</option>
                <option>Ayesha Khan</option>
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="qt-valid">Valid Until</label>
              <input id="qt-valid" type="date" className="ui-input" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
            </div>
            <div className="ui-field ui-field--full">
              <label htmlFor="qt-add">Add Line Item</label>
              <div className="ui-toolbar">
                <select id="qt-add" className="ui-select" style={{ flex: 1 }} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                  {POS_CATALOG.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {formatPKR(p.price)}</option>
                  ))}
                </select>
                <button type="button" className="ui-btn ui-btn--secondary" onClick={addLine}>Add Item</button>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            {lines.map((line) => (
              <div key={line.id} className="ui-toggle-row">
                <div>
                  <div className="ui-toggle-title">{line.name}</div>
                  <div className="ui-toggle-desc">{line.qty} × {formatPKR(line.price)}</div>
                </div>
                <div className="ui-toolbar">
                  <strong>{formatPKR(line.qty * line.price)}</strong>
                  <button
                    type="button"
                    className="ui-btn ui-btn--danger ui-btn--sm"
                    onClick={() => setLines((prev) => prev.filter((l) => l.id !== line.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="pos-total-row pos-total-row--grand" style={{ marginTop: 14 }}>
              <span>Estimated Total</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <div className="ui-field" style={{ marginTop: 18 }}>
            <label htmlFor="qt-notes">Terms / Notes</label>
            <textarea id="qt-notes" className="ui-textarea" placeholder="Prices valid for 7 days..." value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        </div>
        <div className="ui-form-actions">
          <button type="button" className="ui-btn ui-btn--secondary" onClick={() => setLines([])}>Clear Items</button>
          <button type="submit" className="ui-btn ui-btn--primary" disabled={lines.length === 0}>Save Quotation</button>
        </div>
      </form>
    </section>
  )
}
