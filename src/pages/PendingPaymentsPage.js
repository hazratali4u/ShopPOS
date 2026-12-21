import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { INVOICES, formatPKR } from '../data/sampleData.js'

const INITIAL_PENDING = INVOICES.filter((i) => i.total > i.paid && i.status !== 'Refunded')

export default function PendingPaymentsPage() {
  const [rows, setRows] = useState(INITIAL_PENDING)
  const [notice, setNotice] = useState('')

  const markPaid = (invoice) => {
    setRows((prev) => prev.filter((r) => r.id !== invoice.id))
    setNotice(`Marked ${invoice.id} (${formatPKR(invoice.total - invoice.paid)}) as fully paid.`)
  }

  const totalDue = rows.reduce((s, r) => s + (r.total - r.paid), 0)

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales / Invoices" title="Pending Payments" badge={`${rows.length} unpaid`} />

      {notice && <div className="ui-notice">{notice}</div>}

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total Balance Due', value: formatPKR(totalDue), tone: 'warn' },
          { label: 'Pending Invoices', value: String(rows.length) },
          { label: 'Overdue Count', value: String(rows.filter((r) => r.status === 'Overdue').length), tone: 'danger' },
        ]}
      />

      <DataTable
        columns={[
          { key: 'id', label: 'Invoice #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'customer', label: 'Customer', render: (r) => <span className="ui-strong">{r.customer}</span> },
          { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (r) => formatPKR(r.total) },
          { key: 'paid', label: 'Paid', align: 'right', nowrap: true, render: (r) => formatPKR(r.paid) },
          { key: 'due', label: 'Balance Due', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.total - r.paid)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
          {
            key: 'action',
            label: 'Action',
            align: 'right',
            render: (r) => (
              <button type="button" className="ui-btn ui-btn--primary ui-btn--sm" onClick={() => markPaid(r)}>
                Record Paid
              </button>
            ),
          },
        ]}
        rows={rows}
        emptyText="All invoices are settled!"
      />
    </section>
  )
}
