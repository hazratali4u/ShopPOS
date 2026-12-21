import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader } from '../components/PageWidgets.js'
import { formatPKR } from '../data/sampleData.js'

const MONTHLY_SUMMARY = [
  { id: 1, month: 'October 2026', sales: 892000, cost: 641000, tax: 44600, profit: 206400 },
  { id: 2, month: 'November 2026', sales: 964500, cost: 695200, tax: 48225, profit: 221075 },
  { id: 3, month: 'December 2026 (MTD)', sales: 742800, cost: 534000, tax: 37140, profit: 171660 },
]

export default function TaxProfitPage() {
  const [taxRate, setTaxRate] = useState('5')
  const totalSales = MONTHLY_SUMMARY.reduce((s, r) => s + r.sales, 0)
  const totalTax = MONTHLY_SUMMARY.reduce((s, r) => s + r.tax, 0)
  const totalProfit = MONTHLY_SUMMARY.reduce((s, r) => s + r.profit, 0)

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports" title="Tax & Profit">
        <select className="ui-select" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} aria-label="Tax rate">
          <option value="0">Tax Exempt (0%)</option>
          <option value="5">Standard (5%)</option>
          <option value="18">GST (18%)</option>
        </select>
      </PageHeader>

      <KpiGrid
        columns={3}
        items={[
          { label: 'Gross Sales (Q4)', value: formatPKR(totalSales) },
          { label: `Collected Tax (${taxRate}% ref)`, value: formatPKR(totalTax), tone: 'warn' },
          { label: 'Net Operating Profit', value: formatPKR(totalProfit), meta: '23.0% avg margin' },
        ]}
      />

      <DataTable
        columns={[
          { key: 'month', label: 'Period', render: (r) => <span className="ui-strong">{r.month}</span> },
          { key: 'sales', label: 'Sales', align: 'right', nowrap: true, render: (r) => formatPKR(r.sales) },
          { key: 'cost', label: 'COGS', align: 'right', nowrap: true, render: (r) => formatPKR(r.cost) },
          { key: 'tax', label: 'Tax', align: 'right', nowrap: true, render: (r) => formatPKR(r.tax) },
          { key: 'profit', label: 'Net Profit', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.profit)}</strong> },
        ]}
        rows={MONTHLY_SUMMARY}
      />
    </section>
  )
}
