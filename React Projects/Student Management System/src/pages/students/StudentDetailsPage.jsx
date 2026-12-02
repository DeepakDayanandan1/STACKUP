import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiEdit2, FiTrash2, FiUserX } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { ConfirmModal } from '../../components/common/ConfirmModal';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';

export function StudentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById, getCourseById, deleteStudent } = useData();
  const { success } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const student = getStudentById(id);

  if (!student) {
    return (
      <div className="card">
        <EmptyState
          icon={FiUserX}
          title="Student not found"
          description="We could not find a student matching this identifier."
          action={
            <Link to="/students" className="btn btn-primary">
              <FiArrowLeft />
              <span>Back to Students</span>
            </Link>
          }
        />
      </div>
    );
  }

  const course = getCourseById(student.courseId);

  const handleDelete = () => {
    deleteStudent(student.id);
    setConfirmOpen(false);
    success(`Student "${student.name}" has been deleted.`, 'Student Deleted');
    navigate('/students', { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Details</h1>
          <p className="page-subtitle">Complete academic and contact profile.</p>
        </div>
        <div className="page-actions">
          <Link to="/students" className="btn btn-secondary">
            <FiArrowLeft />
            <span>All Students</span>
          </Link>
          <Link to={`/students/edit/${student.id}`} className="btn btn-primary">
            <FiEdit2 />
            <span>Edit Student</span>
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmOpen(true)}
          >
            <FiTrash2 />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <div className="card">
        <div
          className="card-header"
          style={{ padding: '24px 24px 20px', alignItems: 'center' }}
        >
          <div className="student-cell" style={{ gap: 16 }}>
            <span className="avatar avatar-lg">{getInitials(student.name)}</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>{student.name}</h2>
                <StatusBadge status={student.status} />
              </div>
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="mono-id">{student.studentId}</span>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Joined {formatDate(student.joiningDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="card-body">
          <div className="detail-grid">
            <div className="detail-item">
              <div className="detail-label">Student ID</div>
              <div className="detail-value">{student.studentId}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Full Name</div>
              <div className="detail-value">{student.name}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Email Address</div>
              <div className="detail-value">{student.email}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Phone Number</div>
              <div className="detail-value">{student.phone}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Gender</div>
              <div className="detail-value">{student.gender}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Joining Date</div>
              <div className="detail-value">{formatDate(student.joiningDate)}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Enrolled Course</div>
              <div className="detail-value">
                {course ? (
                  <Link
                    to={`/courses/${course.id}`}
                    style={{ color: 'var(--primary)', textDecoration: 'underline' }}
                  >
                    {course.name} ({course.courseId})
                  </Link>
                ) : (
                  <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>
                )}
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Course Duration & Fee</div>
              <div className="detail-value">
                {course ? `${course.duration} • ${formatCurrency(course.fee)}` : '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Student"
        message={`Are you sure you want to delete "${student.name}" (${student.studentId})? This action cannot be undone.`}
        confirmLabel="Delete Student"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
