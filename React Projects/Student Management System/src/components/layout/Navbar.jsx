import { useLocation } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/formatters';

function getPageTitle(pathname) {
  if (pathname.startsWith('/dashboard')) return 'Dashboard Overview';
  if (pathname === '/students/add') return 'Add Student';
  if (pathname.startsWith('/students/edit/')) return 'Edit Student';
  if (pathname.startsWith('/students/') && pathname !== '/students') return 'Student Details';
  if (pathname.startsWith('/students')) return 'Student Management';
  if (pathname === '/courses/add') return 'Add Course';
  if (pathname.startsWith('/courses/edit/')) return 'Edit Course';
  if (pathname.startsWith('/courses/') && pathname !== '/courses') return 'Course Details';
  if (pathname.startsWith('/courses')) return 'Course Management';
  return 'EduPulse';
}

export function Navbar({ onMenuToggle }) {
  const { user } = useAuth();
  const location = useLocation();
  const title = getPageTitle(location.pathname);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
        >
          <FiMenu size={20} />
        </button>
        <span className="topbar-title">{title}</span>
      </div>

      <div className="topbar-right">
        {user && (
          <div className="user-pill">
            <span className="avatar">{getInitials(user.name)}</span>
            <div>
              <div className="user-pill-name">{user.name}</div>
              <div className="user-pill-role">{user.role || 'Administrator'}</div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
