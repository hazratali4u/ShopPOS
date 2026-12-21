import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { INVOICES, LOW_STOCK_ITEMS, formatPKR } from '../data/sampleData.js'

const WEEKLY_SALES = [
  { day: 'Mon', amount: 42000 },
  { day: 'Tue', amount: 58500 },
  { day: 'Wed', amount: 49200 },
  { day: 'Thu', amount: 64800 },
  { day: 'Fri', amount: 81400 },
  { day: 'Sat', amount: 92600 },
  { day: 'Sun', amount: 54300 },
]

export default function DashboardPage({ onNavigate }) {
  const [range, setRange] = useState('This Week')
  const maxSale = Math.max(...WEEKLY_SALES.map((d) => d.amount))

  return (
    <section className="ui-page">
      <PageHeader
        kicker="Overview"
        title="Dashboard"
        subtitle="Daily snapshot of your shop sales, receivables, and stock health."
      >
        <select
          className="ui-select"
          value={range}
          onChange={(e) => setRange(e.target.value)}
          aria-label="Date range"
        >
          <option>Today</option>
          <option>This Week</option>
          <option>This Month</option>
        </select>
        <button
          type="button"
          className="ui-btn ui-btn--primary"
          onClick={() => onNavigate && onNavigate('/pos')}
        >
          Open POS
        </button>
      </PageHeader>

      <KpiGrid
        items={[
          { label: `${range} Sales`, value: formatPKR(442800), meta: '+12.4% vs previous' },
          { label: 'Invoices Issued', value: '128', meta: '14 issued today' },
          { label: 'Receivables Due', value: formatPKR(56340), meta: '3 open accounts', tone: 'warn' },
          { label: 'Low Stock Alerts', value: String(LOW_STOCK_ITEMS.length), meta: '1 out of stock', tone: 'danger' },
        ]}
      />

      <div className="ui-split-grid">
        <div className="ui-card">
          <div className="ui-card-head">
            <h2>Sales Trend ({range})</h2>
            <span className="ui-badge ui-badge--info">PKR</span>
          </div>
          <div className="ui-card-body">
            <div className="ui-bar-chart" role="img" aria-label="Weekly sales bar chart">
              {WEEKLY_SALES.map((item) => (
                <div key={item.day} className="ui-bar-col">
                  <span className="ui-bar-val">{Math.round(item.amount / 1000)}k</span>
                  <div
                    className="ui-bar"
                    style={{ height: `${Math.round((item.amount / maxSale) * 100)}%` }}
                    title={`${item.day}: ${formatPKR(item.amount)}`}
                  />
                  <span className="ui-bar-label">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ui-card">
          <div className="ui-card-head">
            <h2>Low Stock Watchlist</h2>
            <button
              type="button"
              className="ui-btn ui-btn--secondary ui-btn--sm"
              onClick={() => onNavigate && onNavigate('/lowstockalerts')}
            >
              View All
            </button>
          </div>
          <div className="ui-card-body">
            {LOW_STOCK_ITEMS.map((item) => (
              <div key={item.id} className="ui-toggle-row">
                <div>
                  <div className="ui-toggle-title">{item.name}</div>
                  <div className="ui-toggle-desc">{item.sku} · Reorder at {item.reorderLevel}</div>
                </div>
                <StatusBadge
                  label={`${item.stock} ${item.unit}`}
                  tone={item.stock === 0 ? 'danger' : 'warn'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <DataTable
        columns={[
          { key: 'id', label: 'Invoice', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'customer', label: 'Customer', render: (r) => <span className="ui-strong">{r.customer}</span> },
          { key: 'method', label: 'Payment' },
          { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.total)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={INVOICES.slice(0, 5)}
      />
    </section>
  )
}
