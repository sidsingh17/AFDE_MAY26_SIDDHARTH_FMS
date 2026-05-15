import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/feedback', label: 'All Feedback' },
  { to: '/submit', label: 'Submit Feedback' },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">📋</span>
        <span className="brand-name">Feedback Management System</span>
      </div>
      <ul className="navbar-links">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
