import { Link } from 'react-router-dom';
import { FiCompass, FiArrowLeft } from 'react-icons/fi';
import { EmptyState } from '../components/common/EmptyState';

export function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div className="card" style={{ maxWidth: 480, width: '100%' }}>
        <EmptyState
          icon={FiCompass}
          title="Page not found"
          description="The page you are looking for does not exist or has been moved."
          action={
            <Link to="/dashboard" className="btn btn-primary">
              <FiArrowLeft />
              <span>Go to Dashboard</span>
            </Link>
          }
        />
      </div>
    </div>
  );
}
