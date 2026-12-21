import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { QUOTATIONS, formatPKR } from '../data/sampleData.js'

export default function SavedQuotationsPage() {
  const [statusFilter, setStatusFilter] = useState('All')
  const rows = QUOTATIONS.filter((q) => statusFilter === 'All' || q.status === statusFilter)

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales / Quotations" title="Saved Quotations" badge={`${rows.length} quotes`}>
        <select className="ui-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option>Draft</option>
          <option>Sent</option>
          <option>Accepted</option>
          <option>Expired</option>
        </select>
      </PageHeader>

      <DataTable
        columns={[
          { key: 'id', label: 'Quote #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Issued', nowrap: true },
          { key: 'validUntil', label: 'Valid Until', nowrap: true },
          { key: 'customer', label: 'Customer', render: (r) => <span className="ui-strong">{r.customer}</span> },
          { key: 'items', label: 'Items', align: 'right' },
          { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.total)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
