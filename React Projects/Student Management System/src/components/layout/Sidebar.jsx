import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiUsers,
  FiUserPlus,
  FiBookOpen,
  FiPlusCircle,
  FiLogOut,
  FiX,
  FiAward,
} from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { getInitials } from '../../utils/formatters';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/students', label: 'All Students', icon: FiUsers, end: true },
  { to: '/students/add', label: 'Add Student', icon: FiUserPlus, end: true },
  { to: '/courses', label: 'All Courses', icon: FiBookOpen, end: true },
  { to: '/courses/add', label: 'Add Course', icon: FiPlusCircle, end: true },
];

export function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { info } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    info('You have been signed out safely.', 'Signed Out');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-header">
          <NavLink to="/dashboard" className="brand-link" onClick={onClose}>
            <span className="brand-icon">
              <FiAward />
            </span>
            <span>
              <span className="brand-name">EduPulse</span>
              <span className="brand-sub">Admin Portal</span>
            </span>
          </NavLink>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Management</div>
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          {user && (
            <div className="sidebar-user">
              <span className="avatar avatar-dark">{getInitials(user.name)}</span>
              <div className="sidebar-user-info">
                <div className="sidebar-user-name">{user.name}</div>
                <div className="sidebar-user-email">{user.email}</div>
              </div>
            </div>
          )}
          <button type="button" className="btn btn-ghost-dark btn-block" onClick={handleLogout}>
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
