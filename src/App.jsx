import { useEffect, useState } from 'react'
import {
  MENU_ITEMS,
  createMenuItemsFromResponse,
  findFirstMenuPath,
  findTrailByPath,
  normalizePath,
} from './menuConfig.js'
import HomePage from './pages/HomePage.js'
import LoginPage from './pages/LoginPage.js'
import { clearApiSession, getApiSession } from './api/apiConfig.js'

function isLoginRoute(pathname) {
  const normalized = normalizePath(pathname)
  return normalized === '/' || normalized === '/login'
}

function App() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname),
  )
  const [menuItems, setMenuItems] = useState(MENU_ITEMS)
  const [employeeName, setEmployeeName] = useState('Staff User')
  const [loginData, setLoginData] = useState(getApiSession)

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (to) => {
    const next = normalizePath(to)
    if (next === normalizePath(window.location.pathname)) return
    window.history.pushState({}, '', next)
    setPathname(next)
  }

  const isAuthenticated = Boolean(loginData?.userID && loginData?.token)

  useEffect(() => {
    if (!isLoginRoute(pathname) && !isAuthenticated) {
      navigate('/login')
    }
  }, [pathname, isAuthenticated])

  useEffect(() => {
    if (isLoginRoute(pathname) || !isAuthenticated) {
      document.title = 'Shop POS — Sign In'
      return
    }
    const trail = findTrailByPath(pathname, menuItems)
    const active = trail?.[trail.length - 1]
    document.title = active ? `${active.label} — Shop POS` : 'Shop POS'
  }, [pathname, menuItems, isAuthenticated])

  if (isLoginRoute(pathname) || !isAuthenticated) {
    return <LoginPage
      onLogin={(loginData) => {
        const nextMenuItems = createMenuItemsFromResponse(loginData.menus)
        setMenuItems(nextMenuItems)
        setEmployeeName(loginData.employeeName || 'Staff User')
        setLoginData(loginData)
        navigate(findFirstMenuPath(nextMenuItems) || '/dashboard')
      }}
    />
  }

  return (
    <HomePage
      currentPath={pathname}
      onNavigate={navigate}
      menuItems={menuItems}
      employeeName={employeeName}
      loginData={loginData}
      onLogout={() => {
        setMenuItems(MENU_ITEMS)
        setEmployeeName('Staff User')
        setLoginData(null)
        clearApiSession()
        navigate('/login')
      }}
    />
  )
}

export default App
