import { useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'

const MODULES = ['Point of Sale', 'Invoices & Refunds', 'Products & Pricing', 'Purchases & Suppliers', 'Reports & Profit', 'Shop Settings']
const ROLES = ['Owner', 'Manager', 'Cashier', 'Stock Clerk']

const INITIAL_MATRIX = {
  Owner: { 'Point of Sale': true, 'Invoices & Refunds': true, 'Products & Pricing': true, 'Purchases & Suppliers': true, 'Reports & Profit': true, 'Shop Settings': true },
  Manager: { 'Point of Sale': true, 'Invoices & Refunds': true, 'Products & Pricing': true, 'Purchases & Suppliers': true, 'Reports & Profit': true, 'Shop Settings': false },
  Cashier: { 'Point of Sale': true, 'Invoices & Refunds': true, 'Products & Pricing': false, 'Purchases & Suppliers': false, 'Reports & Profit': false, 'Shop Settings': false },
  'Stock Clerk': { 'Point of Sale': false, 'Invoices & Refunds': false, 'Products & Pricing': true, 'Purchases & Suppliers': true, 'Reports & Profit': false, 'Shop Settings': false },
}

export default function RolePermissionsPage() {
  const [matrix, setMatrix] = useState(INITIAL_MATRIX)
  const [saved, setSaved] = useState('')

  const toggle = (role, mod) => {
    if (role === 'Owner') return
    setSaved('')
    setMatrix((prev) => ({
      ...prev,
      [role]: { ...prev[role], [mod]: !prev[role][mod] },
    }))
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Settings / Users & Roles" title="Role Permissions">
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setSaved('Role permissions updated.')}>
          Save Matrix
        </button>
      </PageHeader>

      {saved && <div className="ui-notice">{saved}</div>}

      <div className="ui-card">
        <div className="ui-table-wrap">
          <table className="ui-table">
            <thead>
              <tr>
                <th>Module</th>
                {ROLES.map((role) => (
                  <th key={role} className="ui-right">{role}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODULES.map((mod) => (
                <tr key={mod}>
                  <td className="ui-strong">{mod}</td>
                  {ROLES.map((role) => (
                    <td key={role} className="ui-right">
                      <input
                        type="checkbox"
                        className="ui-checkbox"
                        checked={Boolean(matrix[role][mod])}
                        disabled={role === 'Owner'}
                        onChange={() => toggle(role, mod)}
                        aria-label={`${role} access to ${mod}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ui-mobile-list">
          {ROLES.map((role) => (
            <div key={role} className="ui-mobile-card">
              <div className="ui-strong" style={{ marginBottom: 4 }}>{role}</div>
              {MODULES.map((mod) => (
                <label key={mod} className="ui-mobile-row" style={{ cursor: role === 'Owner' ? 'default' : 'pointer' }}>
                  <span>{mod}</span>
                  <input
                    type="checkbox"
                    className="ui-checkbox"
                    checked={Boolean(matrix[role][mod])}
                    disabled={role === 'Owner'}
                    onChange={() => toggle(role, mod)}
                  />
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
