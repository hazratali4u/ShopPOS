import { useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'

export default function StoreProfilePage() {
  const [form, setForm] = useState({
    shopName: 'Al-Madina General Store',
    ownerName: 'Muhammad Hazrat',
    phone: '0300-1000001',
    email: 'owner@shoppos.pk',
    currency: 'PKR',
    ntn: '42101-1234567-1',
    address: 'Main Market, Gulberg III, Lahore, Pakistan',
  })
  const [saved, setSaved] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Settings" title="Store Profile" subtitle="Details shown on invoices, quotations, and printed receipts." />
      {saved && <div className="ui-notice">{saved}</div>}

      <form
        className="ui-card"
        style={{ maxWidth: 820 }}
        onSubmit={(e) => {
          e.preventDefault()
          setSaved(`Store profile updated for ${form.shopName}.`)
        }}
      >
        <div className="ui-card-head"><h2>Shop Information</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="sp-name">Shop Name</label>
              <input id="sp-name" name="shopName" className="ui-input" required value={form.shopName} onChange={handleChange} />
            </div>
            <div className="ui-field">
              <label htmlFor="sp-owner">Owner Name</label>
              <input id="sp-owner" name="ownerName" className="ui-input" value={form.ownerName} onChange={handleChange} />
            </div>
            <div className="ui-field">
              <label htmlFor="sp-phone">Phone Number</label>
              <input id="sp-phone" name="phone" className="ui-input" value={form.phone} onChange={handleChange} />
            </div>
            <div className="ui-field">
              <label htmlFor="sp-email">Email Address</label>
              <input id="sp-email" name="email" type="email" className="ui-input" value={form.email} onChange={handleChange} />
            </div>
            <div className="ui-field">
              <label htmlFor="sp-currency">Currency</label>
              <select id="sp-currency" name="currency" className="ui-select" value={form.currency} onChange={handleChange}>
                <option value="PKR">PKR (Pakistani Rupee)</option>
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="sp-ntn">Tax / NTN Number</label>
              <input id="sp-ntn" name="ntn" className="ui-input" value={form.ntn} onChange={handleChange} />
            </div>
            <div className="ui-field ui-field--full">
              <label htmlFor="sp-address">Shop Address</label>
              <textarea id="sp-address" name="address" className="ui-textarea" value={form.address} onChange={handleChange} />
            </div>
          </div>
        </div>
        <div className="ui-form-actions">
          <button type="submit" className="ui-btn ui-btn--primary">Save Profile</button>
        </div>
      </form>
    </section>
  )
}
