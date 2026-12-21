import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { PURCHASE_ORDERS } from '../data/sampleData.js'

const OPEN_POS = PURCHASE_ORDERS.filter((p) => p.status === 'Ordered' || p.status === 'Partial')

export default function ReceiveStockPage() {
  const [selectedPo, setSelectedPo] = useState(OPEN_POS[0]?.id ?? 'PO-501')
  const [qtyReceived, setQtyReceived] = useState('40')
  const [invoiceRef, setInvoiceRef] = useState('')
  const [notice, setNotice] = useState('')

  const handleReceive = (e) => {
    e.preventDefault()
    setNotice(`Recorded receipt of ${qtyReceived} units against ${selectedPo}${invoiceRef ? ` (Supplier Inv: ${invoiceRef})` : ''}.`)
    setInvoiceRef('')
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Purchases / Purchase Orders" title="Receive Stock" />
      {notice && <div className="ui-notice">{notice}</div>}

      <form className="ui-card" onSubmit={handleReceive}>
        <div className="ui-card-head"><h2>Goods Receipt Note (GRN)</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="grn-po">Open Purchase Order</label>
              <select id="grn-po" className="ui-select" value={selectedPo} onChange={(e) => setSelectedPo(e.target.value)}>
                {OPEN_POS.map((p) => <option key={p.id} value={p.id}>{p.id} — {p.supplier}</option>)}
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="grn-qty">Units Received</label>
              <input id="grn-qty" type="number" min="1" required className="ui-input" value={qtyReceived} onChange={(e) => setQtyReceived(e.target.value)} />
            </div>
            <div className="ui-field ui-field--full">
              <label htmlFor="grn-ref">Supplier Invoice / Delivery Challan #</label>
              <input id="grn-ref" className="ui-input" placeholder="e.g. SUP-88321" value={invoiceRef} onChange={(e) => setInvoiceRef(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="ui-form-actions">
          <button type="submit" className="ui-btn ui-btn--primary">Confirm Stock Received</button>
        </div>
      </form>

      <DataTable
        columns={[
          { key: 'id', label: 'PO #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'supplier', label: 'Supplier', render: (r) => <span className="ui-strong">{r.supplier}</span> },
          { key: 'orderedQty', label: 'Ordered', align: 'right' },
          { key: 'receivedQty', label: 'Already Received', align: 'right' },
          { key: 'remaining', label: 'Remaining', align: 'right', render: (r) => <strong>{r.orderedQty - r.receivedQty}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={OPEN_POS}
      />
    </section>
  )
}
