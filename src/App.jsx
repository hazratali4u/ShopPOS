import { useEffect, useState } from 'react'
import { findTrailByPath, normalizePath } from './menuConfig.js'
import HomePage from './pages/HomePage.js'
import LoginPage from './pages/LoginPage.js'

function isLoginRoute(pathname) {
  const normalized = normalizePath(pathname)
  return normalized === '/' || normalized === '/login'
}

function App() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname),
  )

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

  useEffect(() => {
    if (isLoginRoute(pathname)) {
      document.title = 'Shop POS — Sign In'
      return
    }
    const trail = findTrailByPath(pathname)
    const active = trail?.[trail.length - 1]
    document.title = active ? `${active.label} — Shop POS` : 'Shop POS'
  }, [pathname])

  if (isLoginRoute(pathname)) {
    return <LoginPage onLogin={() => navigate('/dashboard')} />
  }

  return (
    <HomePage
      currentPath={pathname}
      onNavigate={navigate}
      onLogout={() => navigate('/login')}
    />
  )
}

export default App
