import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiUsers } from 'react-icons/fi';
import { formatCurrency } from '../../utils/formatters';

export function CourseCard({ course, enrolledCount, onRequestDelete }) {
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="mono-id">{course.courseId}</span>
        <span className="badge badge-primary">
          <FiUsers size={12} />
          {enrolledCount} {enrolledCount === 1 ? 'Student' : 'Students'}
        </span>
      </div>

      <h3 className="course-card-title">{course.name}</h3>
      <p className="course-card-desc">{course.description}</p>

      <div className="course-meta-row">
        <div>
          <div className="course-meta-label">Duration</div>
          <div className="course-meta-value">{course.duration}</div>
        </div>
        <div>
          <div className="course-meta-label">Fee</div>
          <div className="course-meta-value">{formatCurrency(course.fee)}</div>
        </div>
        <div>
          <div className="course-meta-label">Enrolled</div>
          <div className="course-meta-value">{enrolledCount}</div>
        </div>
      </div>

      <div className="course-card-actions">
        <Link to={`/courses/${course.id}`} className="btn btn-secondary btn-sm">
          <FiUsers />
          <span>View Students</span>
        </Link>
        <div className="table-actions">
          <Link
            to={`/courses/edit/${course.id}`}
            className="icon-btn"
            title="Edit course"
            aria-label={`Edit ${course.name}`}
          >
            <FiEdit2 />
          </Link>
          <button
            type="button"
            className="icon-btn danger"
            title="Delete course"
            aria-label={`Delete ${course.name}`}
            onClick={() => onRequestDelete(course)}
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </article>
  );
}
