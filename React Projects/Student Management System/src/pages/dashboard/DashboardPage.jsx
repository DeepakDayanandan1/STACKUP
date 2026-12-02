import { Link } from 'react-router-dom';
import {
  FiUsers,
  FiBookOpen,
  FiUserCheck,
  FiUserX,
  FiUserPlus,
  FiPlusCircle,
  FiArrowRight,
} from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useAuth } from '../../hooks/useAuth';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';

export function DashboardPage() {
  const { user } = useAuth();
  const { students, courses } = useData();

  const totalStudents = students.length;
  const totalCourses = courses.length;
  const activeStudents = students.filter((s) => s.status === 'Active').length;
  const inactiveStudents = students.filter((s) => s.status === 'Inactive').length;

  const courseMap = new Map(courses.map((course) => [course.id, course]));

  const recentStudents = [...students]
    .sort((a, b) => {
      const timeA = new Date(a.createdAt || a.joiningDate || 0).getTime();
      const timeB = new Date(b.createdAt || b.joiningDate || 0).getTime();
      return timeB - timeA;
    })
    .slice(0, 5);

  const courseEnrollments = courses.map((course) => ({
    ...course,
    enrolledCount: students.filter((s) => s.courseId === course.id).length,
  }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'Administrator'}</h1>
          <p className="page-subtitle">
            Here is a live summary of student enrollments and course activity.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/courses/add" className="btn btn-secondary">
            <FiPlusCircle />
            <span>Add Course</span>
          </Link>
          <Link to="/students/add" className="btn btn-primary">
            <FiUserPlus />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      <section className="stats-grid" aria-label="Application summary statistics">
        <StatCard
          label="Total Students"
          value={totalStudents}
          hint="All registered student records"
          icon={FiUsers}
          tone="indigo"
        />
        <StatCard
          label="Total Courses"
          value={totalCourses}
          hint="Available academic programs"
          icon={FiBookOpen}
          tone="sky"
        />
        <StatCard
          label="Active Students"
          value={activeStudents}
          hint={
            totalStudents > 0
              ? `${Math.round((activeStudents / totalStudents) * 100)}% of total enrollment`
              : 'Currently active'
          }
          icon={FiUserCheck}
          tone="emerald"
        />
        <StatCard
          label="Inactive Students"
          value={inactiveStudents}
          hint={
            totalStudents > 0
              ? `${Math.round((inactiveStudents / totalStudents) * 100)}% of total enrollment`
              : 'Currently inactive'
          }
          icon={FiUserX}
          tone="amber"
        />
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Recently Added Students</h2>
            <Link to="/students" className="btn btn-ghost btn-sm">
              <span>View all</span>
              <FiArrowRight />
            </Link>
          </div>

          {recentStudents.length === 0 ? (
            <EmptyState
              icon={FiUsers}
              title="No students added yet"
              description="Add your first student record to track admissions and course enrollments."
              action={
                <Link to="/students/add" className="btn btn-primary btn-sm">
                  <FiUserPlus />
                  <span>Add Student</span>
                </Link>
              }
            />
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Joined</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentStudents.map((student) => {
                    const course = courseMap.get(student.courseId);
                    return (
                      <tr key={student.id}>
                        <td>
                          <div className="student-cell">
                            <span className="avatar">{getInitials(student.name)}</span>
                            <div>
                              <Link
                                to={`/students/${student.id}`}
                                className="student-cell-name"
                              >
                                {student.name}
                              </Link>
                              <div className="student-cell-sub">{student.studentId}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          {course ? (
                            <span className="badge badge-primary">{course.name}</span>
                          ) : (
                            <span className="badge badge-neutral">Unassigned</span>
                          )}
                        </td>
                        <td>{formatDate(student.joiningDate)}</td>
                        <td>
                          <StatusBadge status={student.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Courses Overview</h2>
            <Link to="/courses" className="btn btn-ghost btn-sm">
              <span>Manage</span>
              <FiArrowRight />
            </Link>
          </div>

          {courseEnrollments.length === 0 ? (
            <EmptyState
              icon={FiBookOpen}
              title="No courses available"
              description="Create a course so you can enroll students into programs."
              action={
                <Link to="/courses/add" className="btn btn-primary btn-sm">
                  <FiPlusCircle />
                  <span>Add Course</span>
                </Link>
              }
            />
          ) : (
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {courseEnrollments.map((course) => (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="detail-item"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.94rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {course.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {course.courseId} &bull; {course.duration} &bull; {formatCurrency(course.fee)}
                    </div>
                  </div>
                  <span className="badge badge-primary" style={{ flexShrink: 0 }}>
                    {course.enrolledCount} {course.enrolledCount === 1 ? 'student' : 'students'}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
