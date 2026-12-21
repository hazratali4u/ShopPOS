import '../pages/SharedPages.css'

export function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function PageHeader({ kicker, title, subtitle, badge, children }) {
  return (
    <div className="ui-header">
      <div>
        {kicker && <p className="ui-kicker">{kicker}</p>}
        <div className="ui-title-row">
          <h1>{title}</h1>
          {badge && <span className="ui-count-badge">{badge}</span>}
        </div>
        {subtitle && <p className="ui-subtitle">{subtitle}</p>}
      </div>
      {children && <div className="ui-toolbar">{children}</div>}
    </div>
  )
}

export function KpiGrid({ items, columns = 4 }) {
  return (
    <div className={`ui-kpi-grid ${columns === 3 ? 'ui-kpi-grid--3' : ''}`}>
      {items.map((item) => (
        <div key={item.label} className="ui-kpi-card">
          <span className="ui-kpi-label">{item.label}</span>
          <span className="ui-kpi-value">{item.value}</span>
          {item.meta && (
            <span
              className={`ui-kpi-meta ${
                item.tone === 'warn'
                  ? 'ui-kpi-meta--warn'
                  : item.tone === 'danger'
                    ? 'ui-kpi-meta--danger'
                    : ''
              }`}
            >
              {item.meta}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

export function StatusBadge({ label, tone = 'neutral' }) {
  return <span className={`ui-badge ui-badge--${tone}`}>{label}</span>
}

export function statusTone(status) {
  switch (status) {
    case 'Paid':
    case 'Active':
    case 'Received':
    case 'Approved':
    case 'Accepted':
    case 'Increase':
    case 'In Stock':
      return 'success'
    case 'Partial':
    case 'Pending':
    case 'Sent':
    case 'Ordered':
    case 'Low Stock':
      return 'warn'
    case 'Overdue':
    case 'Refunded':
    case 'Cancelled':
    case 'Decrease':
    case 'Expired':
    case 'Out of Stock':
      return 'danger'
    default:
      return 'neutral'
  }
}

export function DataTable({ columns, rows, emptyText = 'No records found.' }) {
  return (
    <div className="ui-card">
      <div className="ui-table-wrap">
        <table className="ui-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={col.align === 'right' ? 'ui-right' : undefined}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="ui-empty">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id ?? idx}>
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`${col.align === 'right' ? 'ui-right' : ''} ${
                        col.nowrap ? 'ui-nowrap' : ''
                      }`}
                    >
                      {col.render ? col.render(row, idx) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="ui-mobile-list">
        {rows.length === 0 ? (
          <div className="ui-empty">{emptyText}</div>
        ) : (
          rows.map((row, idx) => (
            <div key={row.id ?? idx} className="ui-mobile-card">
              {columns.map((col) => (
                <div key={col.key} className="ui-mobile-row">
                  <span className="ui-mobile-key">{col.label}</span>
                  <span>{col.render ? col.render(row, idx) : row[col.key]}</span>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
