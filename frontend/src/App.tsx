
import { useState } from 'react'
import './App.css'

type Page = 'home' | 'login' | 'register' | 'admin-login'

const categories = [
  { icon: '🛣️', name: 'Road & Potholes', description: 'Damaged roads and potholes' },
  { icon: '🗑️', name: 'Garbage', description: 'Waste collection and disposal' },
  { icon: '💡', name: 'Streetlights', description: 'Broken or non-working lights' },
  { icon: '💧', name: 'Water Issues', description: 'Leakage and water supply' },
]

function App() {
  const [page, setPage] = useState<Page>('home')

  const goTo = (nextPage: Page) => {
    setPage(nextPage)
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <button className="brand" onClick={() => goTo('home')}>
          <span className="brand-icon">F</span>
          FixMyCity<span className="brand-dot">.</span>
        </button>

        {page === 'home' && (
          <>
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#categories">Issues</a>
              <a href="#how-it-works">How It Works</a>
            </div>
            <div className="nav-actions">
              <button className="login-link" onClick={() => goTo('login')}>Login</button>
              <button className="nav-button" onClick={() => goTo('register')}>Get Started</button>
            </div>
          </>
        )}

        {page !== 'home' && (
          <button className="login-link" onClick={() => goTo('home')}>
            ← Back to Home
          </button>
        )}
      </nav>

      {page === 'home' && (
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <span className="eyebrow">✦ SMARTER CITIES START WITH YOU</span>
              <h1>Your City.<br /><span>Your Voice.</span><br />Your Impact.</h1>
              <p>
                Help make your neighbourhood better.
                Report civic issues, track their progress
                and be part of positive change.
              </p>
              <div className="hero-buttons">
                <button className="primary-button" onClick={() => goTo('register')}>
                  Report an Issue →
                </button>
                <button className="secondary-button" onClick={() => goTo('login')}>
                  Track Complaint
                </button>
              </div>
              <div className="hero-note">
                <span className="online-dot"></span>
                Every report brings us one step closer to a better city.
              </div>
            </div>

            <div className="hero-visual">
              <div className="city-card">
                <div className="city-card-label">BUILDING BETTER COMMUNITIES</div>
                <div className="city-illustration">🏙️</div>
                <div className="city-card-footer">
                  <span>Better streets.</span>
                  <span>Better tomorrow.</span>
                </div>
              </div>
              <div className="floating-card">
                <span className="success-icon">✓</span>
                <div>
                  <strong>Every voice matters</strong>
                  <small>Make your city better</small>
                </div>
              </div>
            </div>
          </section>

          <section className="categories section" id="categories">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT NEEDS ATTENTION?</span>
                <h2>Report a civic issue</h2>
                <p>Choose a category and help improve your neighbourhood.</p>
              </div>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <button className="category-card" key={category.name} onClick={() => goTo('register')}>
                  <span className="category-icon">{category.icon}</span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="card-arrow">↗</span>
                </button>
              ))}
            </div>
          </section>

          <section className="how-section section" id="how-it-works">
            <span className="eyebrow">SIMPLE. TRANSPARENT. EFFECTIVE.</span>
            <h2>How FixMyCity works</h2>
            <div className="steps">
              <div className="step"><span>01</span><h3>Report</h3><p>Submit an issue with its location and a photo.</p></div>
              <div className="step"><span>02</span><h3>Track</h3><p>Follow your complaint and check its latest status.</p></div>
              <div className="step"><span>03</span><h3>Resolve</h3><p>Stay updated as the issue moves towards resolution.</p></div>
            </div>
          </section>

          <section className="cta-section">
            <div>
              <span className="eyebrow">BE THE CHANGE</span>
              <h2>See a problem? Help make it better.</h2>
              <p>Your neighbourhood deserves attention.</p>
            </div>
            <button className="cta-button" onClick={() => goTo('register')}>Get Started →</button>
          </section>
        </main>
      )}

      {page === 'login' && (
        <AuthLayout
          title="Welcome back"
          subtitle="Sign in to track your complaints and make a difference."
          onSwitch={() => goTo('register')}
        >
          <form onSubmit={(e) => { e.preventDefault(); alert('Login will be connected to our backend in the next stage.') }}>
            <label>Email address</label>
            <input type="email" placeholder="Enter your email" required />
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required minLength={8} />
            <button className="auth-submit" type="submit">Sign In →</button>
          </form>
          <button className="admin-link" onClick={() => goTo('admin-login')}>Are you an administrator? Admin Login →</button>
        </AuthLayout>
      )}

      {page === 'register' && (
        <AuthLayout
          title="Create your account"
          subtitle="Join your community and help improve your city."
          onSwitch={() => goTo('login')}
        >
          <form onSubmit={(e) => { e.preventDefault(); alert('Registration will be connected to our backend in the next stage.') }}>
            <label>Full name</label>
            <input type="text" placeholder="Enter your full name" required />
            <label>Email address</label>
            <input type="email" placeholder="Enter your email" required />
            <label>Password</label>
            <input type="password" placeholder="Create a password (minimum 8 characters)" required minLength={8} />
            <label>Confirm password</label>
            <input type="password" placeholder="Confirm your password" required minLength={8} />
            <button className="auth-submit" type="submit">Create Account →</button>
          </form>
        </AuthLayout>
      )}

      {page === 'admin-login' && (
        <AuthLayout
          title="Administrator login"
          subtitle="Authorised administrators can access the management dashboard."
          onSwitch={() => goTo('login')}
        >
          <form onSubmit={(e) => { e.preventDefault(); alert('Admin authentication will be connected securely through our backend.') }}>
            <label>Admin email</label>
            <input type="email" placeholder="Enter admin email" required />
            <label>Password</label>
            <input type="password" placeholder="Enter admin password" required minLength={8} />
            <button className="auth-submit" type="submit">Admin Sign In →</button>
          </form>
          <p className="security-note">🔒 Administrator access is restricted and will be verified by the backend.</p>
        </AuthLayout>
      )}

      <footer className="footer">
        <button className="brand" onClick={() => goTo('home')}>
          <span className="brand-icon">F</span>
          FixMyCity<span className="brand-dot">.</span>
        </button>
        <p>Report. Track. Improve Your City.</p>
        <span>© 2026 FixMyCity · MCA Academic Project</span>
      </footer>
    </div>
  )
}

type AuthLayoutProps = {
  title: string
  subtitle: string
  onSwitch: () => void
  children: React.ReactNode
}

function AuthLayout({ title, subtitle, onSwitch, children }: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-symbol">F</div>
        <span className="eyebrow">FIXMYCITY CIVIC PORTAL</span>
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
        <p className="auth-switch">
          {title === 'Create your account' ? 'Already have an account?' : 'New to FixMyCity?'}
          {' '}
          <button onClick={onSwitch}>
            {title === 'Create your account' ? 'Sign in' : 'Create account'}
          </button>
        </p>
      </div>
    </main>
  )
}

export default App
