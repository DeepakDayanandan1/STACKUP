import { Link } from 'react-router-dom';
import { FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { StatusBadge } from '../common/StatusBadge';
import { formatDate, getInitials } from '../../utils/formatters';

export function StudentTable({ students, courseMap, onRequestDelete }) {
  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student</th>
            <th>Course</th>
            <th>Phone</th>
            <th>Joining Date</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const course = courseMap.get(student.courseId);
            return (
              <tr key={student.id}>
                <td>
                  <span className="mono-id">{student.studentId}</span>
                </td>
                <td>
                  <div className="student-cell">
                    <span className="avatar">{getInitials(student.name)}</span>
                    <div>
                      <Link to={`/students/${student.id}`} className="student-cell-name">
                        {student.name}
                      </Link>
                      <div className="student-cell-sub">{student.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  {course ? (
                    <Link to={`/courses/${course.id}`} className="badge badge-primary">
                      {course.name}
                    </Link>
                  ) : (
                    <span className="badge badge-neutral">Unassigned</span>
                  )}
                </td>
                <td>{student.phone}</td>
                <td>{formatDate(student.joiningDate)}</td>
                <td>
                  <StatusBadge status={student.status} />
                </td>
                <td>
                  <div className="table-actions">
                    <Link
                      to={`/students/${student.id}`}
                      className="icon-btn"
                      title="View student details"
                      aria-label={`View ${student.name}`}
                    >
                      <FiEye />
                    </Link>
                    <Link
                      to={`/students/edit/${student.id}`}
                      className="icon-btn"
                      title="Edit student"
                      aria-label={`Edit ${student.name}`}
                    >
                      <FiEdit2 />
                    </Link>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Delete student"
                      aria-label={`Delete ${student.name}`}
                      onClick={() => onRequestDelete(student)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
