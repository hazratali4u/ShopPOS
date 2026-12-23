import { useState } from 'react'
import { API_BASE_URL, normalizeApiSession, saveApiSession } from '../api/apiConfig.js'
import './LoginPage.css'

function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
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

export default function LoginPage({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const invalidCredentialsMessage = 'Invalid username or password.'

  const getApiMessage = (data) =>
    typeof data === 'string'
      ? data
      : data?.message || data?.Message || data?.error || data?.Error || ''

  const isInvalidCredentialsMessage = (message) =>
    /invalid|unauthorized|username|password|credential/i.test(message)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/GetUserData`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Username: username,
          Password: password,
          TypeID: 1,
        }),
      })

      const data = await response.json().catch(() => null)
      const apiMessage = getApiMessage(data)

      if (!response.ok) {
        throw new Error(
          response.status === 401 ||
            response.status === 403 ||
            isInvalidCredentialsMessage(apiMessage)
            ? invalidCredentialsMessage
            : apiMessage || 'Unable to sign in.',
        )
      }

      const apiSession = normalizeApiSession(data)

      if (!data || !Array.isArray(data.menus) || !apiSession.userID || !apiSession.token) {
        throw new Error(
          isInvalidCredentialsMessage(apiMessage)
            ? invalidCredentialsMessage
            : 'Unable to sign in. Please check your username and password.',
        )
      }

      if (onLogin) {
        const visibleMenus = data.menus.filter(
          (menu) => Number(menu?.IsActive ?? menu?.isActive) === 0,
        )

        const savedSession = saveApiSession({
          ...data,
          ...apiSession,
        })

        onLogin({
          ...data,
          ...savedSession,
          menus: visibleMenus,
        })
      }
    } catch (error) {
      setErrorMessage(
        error instanceof TypeError
          ? 'Unable to connect to the login service.'
          : error.message || 'Unable to sign in.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <aside className="login-brand-panel" aria-hidden="true">
          <div className="brand-header">
            <span className="brand-icon">
              <BrandMark />
            </span>
            <span className="brand-name">Shop POS</span>
          </div>

          <div className="brand-copy">
            <h2>Everything your counter needs, in one place.</h2>
            <p>
              Fast checkout, clear inventory tracking, and effortless shift
              summaries built for everyday retail.
            </p>
          </div>

          <div className="brand-highlights">
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Quick barcode &amp; touch checkout</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Real-time stock &amp; low-item alerts</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Daily sales &amp; drawer reconciliation</span>
            </div>
          </div>

          <div className="terminal-status">
            <span className="status-indicator" />
            <span>Register ready</span>
          </div>
        </aside>

        <main className="login-form-panel">
          <div className="mobile-brand">
            <span className="brand-icon brand-icon--mobile">
              <BrandMark />
            </span>
            <span className="mobile-brand-name">Shop POS</span>
          </div>

          <div className="form-header">
            <h1>Welcome back</h1>
            <p>Sign in with your staff account to open the register.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="login-username">Username</label>
              <div className="input-wrapper">
                <span className="input-icon input-icon--left">
                  <UserIcon />
                </span>
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon input-icon--left">
                  <LockIcon />
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="input-with-toggle"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <button type="submit" className="submit-button" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
            {errorMessage && (
              <p className="login-error" role="alert">
                {errorMessage}
              </p>
            )}
          </form>

          <p className="login-footer">
            Need terminal access? Contact your store manager.
          </p>
        </main>
      </div>
    </div>
  )
}
