import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiBookOpen, FiEdit2, FiTrash2, FiUserPlus, FiUsers, FiEye } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { DeleteCourseModal } from '../../components/courses/DeleteCourseModal';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';

export function CourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, getCourseById, getStudentsByCourse, deleteCourse } = useData();
  const { success } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const course = getCourseById(id);

  if (!course) {
    return (
      <div className="card">
        <EmptyState
          icon={FiBookOpen}
          title="Course not found"
          description="We could not find a course matching this identifier."
          action={
            <Link to="/courses" className="btn btn-primary">
              <FiArrowLeft />
              <span>Back to Courses</span>
            </Link>
          }
        />
      </div>
    );
  }

  const enrolledStudents = getStudentsByCourse(course.id);

  const handleConfirmDelete = (reassignCourseId) => {
    deleteCourse(course.id, { reassignCourseId });
    setShowDeleteModal(false);
    success(`Course "${course.name}" has been deleted.`, 'Course Deleted');
    navigate('/courses', { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{course.name}</h1>
          <p className="page-subtitle">Course details and enrolled student roster.</p>
        </div>
        <div className="page-actions">
          <Link to="/courses" className="btn btn-secondary">
            <FiArrowLeft />
            <span>All Courses</span>
          </Link>
          <Link to={`/courses/edit/${course.id}`} className="btn btn-primary">
            <FiEdit2 />
            <span>Edit Course</span>
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setShowDeleteModal(true)}
          >
            <FiTrash2 />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 22 }}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="mono-id">{course.courseId}</span>
            <h2 className="card-title">Course Overview</h2>
          </div>
          <span className="badge badge-primary">
            {enrolledStudents.length} {enrolledStudents.length === 1 ? 'Student' : 'Students'} Enrolled
          </span>
        </div>

        <div className="card-body">
          <div className="detail-grid">
            <div className="detail-item">
              <div className="detail-label">Course ID</div>
              <div className="detail-value">{course.courseId}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Course Name</div>
              <div className="detail-value">{course.name}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Course Duration</div>
              <div className="detail-value">{course.duration}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Course Fee</div>
              <div className="detail-value">{formatCurrency(course.fee)}</div>
            </div>

            <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
              <div className="detail-label">Course Description</div>
              <div className="detail-value" style={{ fontWeight: 500, lineHeight: 1.6 }}>
                {course.description}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Enrolled Students ({enrolledStudents.length})</h2>
          <Link
            to="/students/add"
            state={{ defaultCourseId: course.id }}
            className="btn btn-primary btn-sm"
          >
            <FiUserPlus />
            <span>Enroll Student</span>
          </Link>
        </div>

        {enrolledStudents.length === 0 ? (
          <EmptyState
            icon={FiUsers}
            title="No students enrolled yet"
            description="No students are currently assigned to this course."
            action={
              <Link
                to="/students/add"
                state={{ defaultCourseId: course.id }}
                className="btn btn-primary btn-sm"
              >
                <FiUserPlus />
                <span>Enroll First Student</span>
              </Link>
            }
          />
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student</th>
                  <th>Phone</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Profile</th>
                </tr>
              </thead>
              <tbody>
                {enrolledStudents.map((student) => (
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
                    <td>{student.phone}</td>
                    <td>{formatDate(student.joiningDate)}</td>
                    <td>
                      <StatusBadge status={student.status} />
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Link to={`/students/${student.id}`} className="btn btn-secondary btn-sm">
                        <FiEye />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DeleteCourseModal
        key={showDeleteModal ? course.id : 'closed'}
        course={showDeleteModal ? course : null}
        enrolledCount={enrolledStudents.length}
        otherCourses={courses.filter((c) => c.id !== course.id)}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
