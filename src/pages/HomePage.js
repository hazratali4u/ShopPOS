import { useState } from 'react'
import { MENU_ITEMS, findTrailByPath, normalizePath } from '../menuConfig.js'
import AllInvoicesPage from './AllInvoicesPage.js'
import BarcodeLabelsPage from './BarcodeLabelsPage.js'
import CategoriesBrandsPage from './CategoriesBrandsPage.js'
import CustomersPage from './CustomersPage.js'
import DailySummaryPage from './DailySummaryPage.js'
import DashboardPage from './DashboardPage.js'
import LowStockAlertsPage from './LowStockAlertsPage.js'
import MovementLogPage from './MovementLogPage.js'
import NewQuotationPage from './NewQuotationPage.js'
import PaymentHistoryPage from './PaymentHistoryPage.js'
import PendingPaymentsPage from './PendingPaymentsPage.js'
import PointOfSalePage from './PointOfSalePage.js'
import ProductPage from './ProductPage.js'
import PurchaseOrdersPage from './PurchaseOrdersPage.js'
import PurchaseReturnsPage from './PurchaseReturnsPage.js'
import ReceiptPrinterPage from './ReceiptPrinterPage.js'
import ReceivablesPage from './ReceivablesPage.js'
import ReceiveStockPage from './ReceiveStockPage.js'
import ReturnsRefundsPage from './ReturnsRefundsPage.js'
import RolePermissionsPage from './RolePermissionsPage.js'
import SalesByCashierPage from './SalesByCashierPage.js'
import SalesByProductPage from './SalesByProductPage.js'
import SavedQuotationsPage from './SavedQuotationsPage.js'
import StaffAccountsPage from './StaffAccountsPage.js'
import StockAdjustmentsPage from './StockAdjustmentsPage.js'
import StockValuationPage from './StockValuationPage.js'
import StoreProfilePage from './StoreProfilePage.js'
import SuppliersPage from './SuppliersPage.js'
import TaxProfitPage from './TaxProfitPage.js'
import UnitsPricingPage from './UnitsPricingPage.js'
import './HomePage.css'

function renderActivePage(activeId, onNavigate) {
  switch (activeId) {
    case 'dashboard':
      return <DashboardPage onNavigate={onNavigate} />
    case 'pos':
      return <PointOfSalePage />
    case 'invoices-all':
      return <AllInvoicesPage />
    case 'invoices-pending':
      return <PendingPaymentsPage />
    case 'invoices-returns':
      return <ReturnsRefundsPage />
    case 'quotations-new':
      return <NewQuotationPage />
    case 'quotations-saved':
      return <SavedQuotationsPage />
    case 'products-list':
      return <ProductPage />
    case 'products-categories':
      return <CategoriesBrandsPage />
    case 'products-barcodes':
      return <BarcodeLabelsPage />
    case 'stock-low':
      return <LowStockAlertsPage />
    case 'stock-adjust':
      return <StockAdjustmentsPage />
    case 'units-pricing':
      return <UnitsPricingPage />
    case 'po-all':
      return <PurchaseOrdersPage />
    case 'po-receive':
      return <ReceiveStockPage />
    case 'po-returns':
      return <PurchaseReturnsPage />
    case 'suppliers':
      return <SuppliersPage />
    case 'customer-list':
      return <CustomersPage />
    case 'ledger-receivables':
      return <ReceivablesPage />
    case 'ledger-payments':
      return <PaymentHistoryPage />
    case 'reports-daily':
      return <DailySummaryPage />
    case 'reports-product':
      return <SalesByProductPage />
    case 'reports-cashier':
      return <SalesByCashierPage />
    case 'reports-valuation':
      return <StockValuationPage />
    case 'reports-movement':
      return <MovementLogPage />
    case 'reports-tax':
      return <TaxProfitPage />
    case 'settings-store':
      return <StoreProfilePage />
    case 'users-staff':
      return <StaffAccountsPage />
    case 'users-roles':
      return <RolePermissionsPage />
    case 'settings-printer':
      return <ReceiptPrinterPage />
    default:
      return <DashboardPage onNavigate={onNavigate} />
  }
}

function MenuIcon({ name }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  switch (name) {
    case 'dashboard':
      return (
        <svg {...props}>
          <rect width="7" height="9" x="3" y="3" rx="1.5" />
          <rect width="7" height="5" x="14" y="3" rx="1.5" />
          <rect width="7" height="9" x="14" y="12" rx="1.5" />
          <rect width="7" height="5" x="3" y="16" rx="1.5" />
        </svg>
      )
    case 'sales':
      return (
        <svg {...props}>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      )
    case 'inventory':
      return (
        <svg {...props}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      )
    case 'purchases':
      return (
        <svg {...props}>
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      )
    case 'customers':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'reports':
      return (
        <svg {...props}>
          <path d="M3 3v16a2 2 0 0 0 2 2h16" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
      )
    case 'settings':
      return (
        <svg {...props}>
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    default:
      return null
  }
}

function BrandMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </svg>
  )
}

function ChevronIcon({ expanded }) {
  return (
    <svg
      className={`nav-chevron ${expanded ? 'is-expanded' : ''}`}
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function SidebarToggleIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
  )
}

function containsActive(item, activeId) {
  if (item.id === activeId) return true
  if (!item.children) return false
  return item.children.some((child) => containsActive(child, activeId))
}

function getExpandedMapForTrail(trail) {
  const expanded = {}
  for (const item of trail) {
    if (item.children) {
      expanded[item.id] = true
    }
  }
  return expanded
}

function isPlainLeftClick(event) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

export default function HomePage({
  currentPath,
  onNavigate,
  onLogout,
  menuItems = MENU_ITEMS,
  employeeName = 'Staff User',
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const matchedTrail = findTrailByPath(currentPath, menuItems)
  const activeTrail = matchedTrail ?? [menuItems[0] ?? MENU_ITEMS[0]]
  const activeItem = activeTrail[activeTrail.length - 1]
  const activeId = activeItem.id

  const [expandedIds, setExpandedIds] = useState(() => ({
    ...getExpandedMapForTrail(activeTrail),
  }))
  const [prevPath, setPrevPath] = useState(currentPath)

  if (prevPath !== currentPath) {
    setPrevPath(currentPath)
    const ancestors = getExpandedMapForTrail(activeTrail)
    if (Object.keys(ancestors).length > 0) {
      setExpandedIds((prev) => ({ ...prev, ...ancestors }))
    }
  }

  const toggleGroup = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const handleLinkClick = (event, path) => {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    if (onNavigate) {
      onNavigate(normalizePath(path))
    }
    setMobileMenuOpen(false)
  }

  const handleLevel1GroupClick = (item) => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false)
      setExpandedIds((prev) => ({ ...prev, [item.id]: true }))
    } else {
      toggleGroup(item.id)
    }
  }

  return (
    <div
      className={`home-layout ${sidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}
    >
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${sidebarCollapsed ? 'is-collapsed' : ''} ${mobileMenuOpen ? 'is-mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">
            <BrandMark />
          </span>
          <span className="sidebar-brand-name">Shop POS</span>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <SidebarToggleIcon />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list nav-level-1">
            {menuItems.map((level1) => {
              const hasChildren = Boolean(level1.children)
              const isExpanded = Boolean(expandedIds[level1.id])
              const isActive = level1.id === activeId
              const isBranchActive = hasChildren && containsActive(level1, activeId)

              return (
                <li key={level1.id} className="nav-item">
                  {hasChildren ? (
                    <button
                      type="button"
                      className={`nav-button nav-button--l1 ${isBranchActive ? 'is-branch-active' : ''}`}
                      onClick={() => handleLevel1GroupClick(level1)}
                      aria-expanded={isExpanded}
                      title={sidebarCollapsed ? level1.label : undefined}
                    >
                      <span className="nav-icon">
                        <MenuIcon name={level1.icon} />
                      </span>
                      <span className="nav-label">{level1.label}</span>
                      <ChevronIcon expanded={isExpanded} />
                    </button>
                  ) : (
                    <a
                      href={level1.path}
                      className={`nav-button nav-button--l1 ${isActive ? 'is-active' : ''}`}
                      onClick={(event) => handleLinkClick(event, level1.path)}
                      aria-current={isActive ? 'page' : undefined}
                      title={sidebarCollapsed ? level1.label : undefined}
                    >
                      <span className="nav-icon">
                        <MenuIcon name={level1.icon} />
                      </span>
                      <span className="nav-label">{level1.label}</span>
                    </a>
                  )}

                  {hasChildren && (
                    <div
                      className={`nav-submenu-wrapper ${isExpanded ? 'is-open' : ''}`}
                    >
                      <div className="nav-submenu-inner">
                        <ul className="nav-list nav-level-2">
                          {level1.children.map((level2) => {
                            const hasL3 = Boolean(level2.children)
                            const isL2Expanded = Boolean(expandedIds[level2.id])
                            const isL2Active = level2.id === activeId
                            const isL2BranchActive =
                              hasL3 && containsActive(level2, activeId)

                            return (
                              <li key={level2.id} className="nav-item">
                                {hasL3 ? (
                                  <button
                                    type="button"
                                    className={`nav-button nav-button--l2 ${isL2BranchActive ? 'is-branch-active' : ''}`}
                                    onClick={() => toggleGroup(level2.id)}
                                    aria-expanded={isL2Expanded}
                                  >
                                    <span className="nav-label">
                                      {level2.label}
                                    </span>
                                    <ChevronIcon expanded={isL2Expanded} />
                                  </button>
                                ) : (
                                  <a
                                    href={level2.path}
                                    className={`nav-button nav-button--l2 ${isL2Active ? 'is-active' : ''}`}
                                    onClick={(event) =>
                                      handleLinkClick(event, level2.path)
                                    }
                                    aria-current={isL2Active ? 'page' : undefined}
                                  >
                                    <span className="nav-label">
                                      {level2.label}
                                    </span>
                                  </a>
                                )}

                                {hasL3 && (
                                  <div
                                    className={`nav-submenu-wrapper ${isL2Expanded ? 'is-open' : ''}`}
                                  >
                                    <div className="nav-submenu-inner">
                                      <ul className="nav-list nav-level-3">
                                        {level2.children.map((level3) => {
                                          const isL3Active =
                                            level3.id === activeId

                                          return (
                                            <li
                                              key={level3.id}
                                              className="nav-item"
                                            >
                                              <a
                                                href={level3.path}
                                                className={`nav-button nav-button--l3 ${isL3Active ? 'is-active' : ''}`}
                                                onClick={(event) =>
                                                  handleLinkClick(
                                                    event,
                                                    level3.path,
                                                  )
                                                }
                                                aria-current={
                                                  isL3Active ? 'page' : undefined
                                                }
                                              >
                                                <span className="nav-dot" />
                                                <span className="nav-label">
                                                  {level3.label}
                                                </span>
                                              </a>
                                            </li>
                                          )
                                        })}
                                      </ul>
                                    </div>
                                  </div>
                                )}
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="nav-button nav-button--logout"
            onClick={onLogout}
            title={sidebarCollapsed ? 'Sign out' : undefined}
          >
            <span className="nav-icon">
              <LogoutIcon />
            </span>
            <span className="nav-label">Sign out</span>
          </button>
        </div>
      </aside>

      <div className="home-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <SidebarToggleIcon />
            </button>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              {activeTrail.map((crumb, index) => (
                <span key={crumb.id} className="breadcrumb-item">
                  {index > 0 && (
                    <span className="breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span
                    className={
                      index === activeTrail.length - 1
                        ? 'breadcrumb-current'
                        : 'breadcrumb-parent'
                    }
                  >
                    {crumb.label}
                  </span>
                </span>
              ))}
            </nav>
          </div>

          <div className="topbar-right">
            <div className="user-badge">
              <span className="user-avatar" aria-hidden="true">
                {employeeName.charAt(0).toUpperCase()}
              </span>
              <span className="user-name">{employeeName}</span>
            </div>
          </div>
        </header>

        <main className="content-area">
          {renderActivePage(activeId, onNavigate)}
        </main>
      </div>
    </div>
  )
}
