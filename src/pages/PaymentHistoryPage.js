import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader } from '../components/PageWidgets.js'
import { PAYMENT_HISTORY, formatPKR } from '../data/sampleData.js'

export default function PaymentHistoryPage() {
  const [method, setMethod] = useState('All')
  const rows = PAYMENT_HISTORY.filter((p) => method === 'All' || p.method === method)

  return (
    <section className="ui-page">
      <PageHeader kicker="Customers / Credit & Ledger" title="Payment History" badge={`${rows.length} payments`}>
        <select className="ui-select" value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="All">All Methods</option>
          <option>Cash</option>
          <option>Card</option>
          <option>EasyPaisa</option>
          <option>Bank</option>
        </select>
      </PageHeader>

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total Collected', value: formatPKR(rows.reduce((s, r) => s + r.amount, 0)) },
          { label: 'Cash Receipts', value: formatPKR(rows.filter((r) => r.method === 'Cash').reduce((s, r) => s + r.amount, 0)) },
          { label: 'Digital / Bank', value: formatPKR(rows.filter((r) => r.method !== 'Cash').reduce((s, r) => s + r.amount, 0)) },
        ]}
      />

      <DataTable
        columns={[
          { key: 'id', label: 'Receipt #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'customer', label: 'Customer', render: (r) => <span className="ui-strong">{r.customer}</span> },
          { key: 'invoice', label: 'Invoice', render: (r) => <span className="ui-code">{r.invoice}</span> },
          { key: 'method', label: 'Method' },
          { key: 'receivedBy', label: 'Received By' },
          { key: 'amount', label: 'Amount', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.amount)}</strong> },
        ]}
        rows={rows}
      />
    </section>
  )
}
