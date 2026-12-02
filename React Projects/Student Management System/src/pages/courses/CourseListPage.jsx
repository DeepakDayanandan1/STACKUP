import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiPlusCircle, FiSearch, FiRotateCcw } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { CourseCard } from '../../components/courses/CourseCard';
import { DeleteCourseModal } from '../../components/courses/DeleteCourseModal';
import { EmptyState } from '../../components/common/EmptyState';

export function CourseListPage() {
  const { courses, students, deleteCourse } = useData();
  const { success } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [courseToDelete, setCourseToDelete] = useState(null);

  const enrollmentCounts = useMemo(() => {
    const counts = new Map();
    for (const student of students) {
      if (student.courseId) {
        counts.set(student.courseId, (counts.get(student.courseId) || 0) + 1);
      }
    }
    return counts;
  }, [students]);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = courses.filter((course) => {
      if (!query) return true;
      return (
        course.name.toLowerCase().includes(query) ||
        course.courseId.toLowerCase().includes(query)
      );
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name, undefined, { sensitivity: 'base' });
      }
      if (sortBy === 'fee-asc') {
        return Number(a.fee) - Number(b.fee);
      }
      if (sortBy === 'fee-desc') {
        return Number(b.fee) - Number(a.fee);
      }
      return 0;
    });
  }, [courses, searchQuery, sortBy]);

  const handleConfirmDelete = (reassignCourseId) => {
    if (!courseToDelete) return;
    const deletedName = courseToDelete.name;
    const enrolled = enrollmentCounts.get(courseToDelete.id) || 0;
    deleteCourse(courseToDelete.id, { reassignCourseId });
    setCourseToDelete(null);

    if (enrolled > 0 && reassignCourseId) {
      const targetCourse = courses.find((c) => c.id === reassignCourseId);
      success(
        `Course "${deletedName}" deleted and ${enrolled} student(s) reassigned to ${
          targetCourse?.name || 'selected course'
        }.`,
        'Course Deleted'
      );
    } else if (enrolled > 0) {
      success(
        `Course "${deletedName}" deleted and ${enrolled} student(s) marked as Unassigned.`,
        'Course Deleted'
      );
    } else {
      success(`Course "${deletedName}" has been deleted.`, 'Course Deleted');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Courses</h1>
          <p className="page-subtitle">
            Browse available courses, tuition fees, durations, and enrolled cohorts.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/courses/add" className="btn btn-primary">
            <FiPlusCircle />
            <span>Add Course</span>
          </Link>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="toolbar" style={{ borderBottom: 'none' }}>
          <div className="search-box">
            <FiSearch className="search-icon" aria-hidden="true" />
            <input
              type="search"
              className="input search-input"
              placeholder="Search courses by name or code..."
              aria-label="Search courses"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              className="select filter-select"
              aria-label="Sort courses"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="name-asc">Name: A → Z</option>
              <option value="name-desc">Name: Z → A</option>
              <option value="fee-asc">Fee: Low to High</option>
              <option value="fee-desc">Fee: High to Low</option>
            </select>

            {searchQuery.trim() !== '' && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSearchQuery('')}
              >
                <FiRotateCcw />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FiBookOpen}
            title="No courses created yet"
            description="Create your first academic course to start enrolling students."
            action={
              <Link to="/courses/add" className="btn btn-primary">
                <FiPlusCircle />
                <span>Add First Course</span>
              </Link>
            }
          />
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FiSearch}
            title="No matching courses"
            description="No courses matched your search query."
            action={
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearchQuery('')}
              >
                <FiRotateCcw />
                <span>Reset Search</span>
              </button>
            }
          />
        </div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolledCount={enrollmentCounts.get(course.id) || 0}
              onRequestDelete={setCourseToDelete}
            />
          ))}
        </div>
      )}

      <DeleteCourseModal
        key={courseToDelete?.id || 'closed'}
        course={courseToDelete}
        enrolledCount={courseToDelete ? enrollmentCounts.get(courseToDelete.id) || 0 : 0}
        otherCourses={
          courseToDelete ? courses.filter((c) => c.id !== courseToDelete.id) : []
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setCourseToDelete(null)}
      />
    </div>
  );
}
