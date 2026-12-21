import { useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'

export default function ReceiptPrinterPage() {
  const [paperSize, setPaperSize] = useState('80mm Thermal')
  const [headerText, setHeaderText] = useState('AL-MADINA GENERAL STORE')
  const [footerText, setFooterText] = useState('Thank you for shopping with us!')
  const [showPhone, setShowPhone] = useState(true)
  const [autoPrint, setAutoPrint] = useState(true)
  const [notice, setNotice] = useState('')

  return (
    <section className="ui-page">
      <PageHeader kicker="Settings" title="Receipt & Printer">
        <button type="button" className="ui-btn ui-btn--secondary" onClick={() => setNotice('Test receipt sent to configured printer.')}>
          Print Test Page
        </button>
      </PageHeader>
      {notice && <div className="ui-notice">{notice}</div>}

      <div className="ui-split-grid">
        <form
          className="ui-card"
          onSubmit={(e) => {
            e.preventDefault()
            setNotice(`Printer settings saved (${paperSize}).`)
          }}
        >
          <div className="ui-card-head"><h2>Printer Preferences</h2></div>
          <div className="ui-card-body">
            <div className="ui-field" style={{ marginBottom: 14 }}>
              <label htmlFor="rp-size">Paper Size</label>
              <select id="rp-size" className="ui-select" value={paperSize} onChange={(e) => setPaperSize(e.target.value)}>
                <option>80mm Thermal</option>
                <option>58mm Thermal</option>
                <option>A4 Laser</option>
              </select>
            </div>
            <div className="ui-field" style={{ marginBottom: 14 }}>
              <label htmlFor="rp-header">Receipt Header Title</label>
              <input id="rp-header" className="ui-input" value={headerText} onChange={(e) => setHeaderText(e.target.value)} />
            </div>
            <div className="ui-field" style={{ marginBottom: 14 }}>
              <label htmlFor="rp-footer">Footer Message</label>
              <input id="rp-footer" className="ui-input" value={footerText} onChange={(e) => setFooterText(e.target.value)} />
            </div>
            <div className="ui-toggle-row">
              <div>
                <div className="ui-toggle-title">Show Shop Phone</div>
                <div className="ui-toggle-desc">Include phone number below header</div>
              </div>
              <input type="checkbox" className="ui-checkbox" checked={showPhone} onChange={(e) => setShowPhone(e.target.checked)} />
            </div>
            <div className="ui-toggle-row">
              <div>
                <div className="ui-toggle-title">Auto-print After Sale</div>
                <div className="ui-toggle-desc">Open print dialog automatically on checkout</div>
              </div>
              <input type="checkbox" className="ui-checkbox" checked={autoPrint} onChange={(e) => setAutoPrint(e.target.checked)} />
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Save Settings</button>
          </div>
        </form>

        <div className="ui-card">
          <div className="ui-card-head">
            <h2>Receipt Preview</h2>
            <span className="ui-badge ui-badge--neutral">{paperSize}</span>
          </div>
          <div className="ui-card-body">
            <div className="receipt-preview">
              <div className="receipt-center">
                <strong>{headerText || 'SHOP POS'}</strong>
                <div>Gulberg III, Lahore</div>
                {showPhone && <div>Tel: 0300-1000001</div>}
              </div>
              <hr className="receipt-hr" />
              <div className="receipt-line"><span>Inv: INV-1048</span><span>20 Dec 2026</span></div>
              <hr className="receipt-hr" />
              <div className="receipt-line"><span>2x Green Tea</span><span>PKR 1,350</span></div>
              <div className="receipt-line"><span>1x Almonds 250g</span><span>PKR 925</span></div>
              <hr className="receipt-hr" />
              <div className="receipt-line"><strong>TOTAL</strong><strong>PKR 2,275</strong></div>
              <hr className="receipt-hr" />
              <div className="receipt-center">{footerText}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
