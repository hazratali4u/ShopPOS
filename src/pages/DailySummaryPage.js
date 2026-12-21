import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader } from '../components/PageWidgets.js'
import { INVOICES, formatPKR } from '../data/sampleData.js'

const PAYMENT_BREAKDOWN = [
  { id: 1, method: 'Cash', transactions: 19, amount: 46200 },
  { id: 2, method: 'Card', transactions: 7, amount: 22850 },
  { id: 3, method: 'EasyPaisa / JazzCash', transactions: 5, amount: 11400 },
  { id: 4, method: 'Credit Sales', transactions: 3, amount: 42090 },
]

export default function DailySummaryPage() {
  const [date, setDate] = useState('2026-12-20')

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports / Sales Reports" title="Daily Summary" subtitle={`Register closeout summary for ${date}.`}>
        <input type="date" className="ui-input" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="button" className="ui-btn ui-btn--secondary" onClick={() => window.print()}>Print Report</button>
      </PageHeader>

      <KpiGrid
        items={[
          { label: 'Gross Sales', value: formatPKR(122540) },
          { label: 'Returns / Refunds', value: formatPKR(1850), tone: 'danger' },
          { label: 'Net Sales', value: formatPKR(120690) },
          { label: 'Transactions', value: String(INVOICES.length + 26) },
        ]}
      />

      <DataTable
        columns={[
          { key: 'method', label: 'Payment Method', render: (r) => <span className="ui-strong">{r.method}</span> },
          { key: 'transactions', label: 'Transactions', align: 'right' },
          { key: 'amount', label: 'Total Amount', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.amount)}</strong> },
        ]}
        rows={PAYMENT_BREAKDOWN}
      />
    </section>
  )
}
