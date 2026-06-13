import { NavLink } from 'react-router-dom'
import Icon from './icons.jsx'
import { Logo } from './ui.jsx'
import PulseLine from './PulseLine.jsx'
import { navItems, farmProfile } from '../data/mockData.js'
import './Sidebar.css'

/** Dashboard sidebar — brand, nav, live farm status, profile. */
export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`sidebar-scrim ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="sidebar-head">
          <Logo to="/app" dark />
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <Icon name="x" size={20} />
          </button>
        </div>

        <div className="sidebar-status">
          <div className="sidebar-status-row">
            <span className="badge badge-live on-dark">
              <span className="badge-dot" />
              Live
            </span>
            <span className="sidebar-status-zones">{farmProfile.zones} zones online</span>
          </div>
          <PulseLine height={26} />
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar-link-icon">
                <Icon name={item.icon} size={19} />
              </span>
              <span className="sidebar-link-label">{item.label}</span>
              {item.badge && <span className="sidebar-link-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <button className="sidebar-profile">
            <span className="sidebar-avatar">AJ</span>
            <span className="sidebar-profile-meta">
              <span className="sidebar-profile-name">{farmProfile.owner}</span>
              <span className="sidebar-profile-farm">{farmProfile.name}</span>
            </span>
            <Icon name="settings" size={16} className="sidebar-profile-gear" />
          </button>
          <NavLink to="/" className="sidebar-exit">
            <Icon name="log-out" size={16} />
            Back to site
          </NavLink>
        </div>
      </aside>
    </>
  )
}
