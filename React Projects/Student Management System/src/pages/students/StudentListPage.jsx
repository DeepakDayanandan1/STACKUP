import { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiUserPlus, FiUsers, FiRotateCcw } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { StudentTable } from '../../components/students/StudentTable';
import { Pagination } from '../../components/common/Pagination';
import { EmptyState } from '../../components/common/EmptyState';
import { ConfirmModal } from '../../components/common/ConfirmModal';

const PAGE_SIZE = 6;

export function StudentListPage() {
  const { students, courses, deleteStudent } = useData();
  const { success } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const searchInputRef = useRef(null);

  const courseMap = useMemo(
    () => new Map(courses.map((course) => [course.id, course])),
    [courses]
  );

  const hasUnassigned = useMemo(
    () => students.some((student) => !student.courseId || !courseMap.has(student.courseId)),
    [students, courseMap]
  );

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = students.filter((student) => {
      const matchesName =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query);

      const matchesCourse =
        courseFilter === 'all'
          ? true
          : courseFilter === 'unassigned'
          ? !student.courseId || !courseMap.has(student.courseId)
          : student.courseId === courseFilter;

      const matchesStatus =
        statusFilter === 'all' ? true : student.status === statusFilter;

      return matchesName && matchesCourse && matchesStatus;
    });

    return [...matches].sort((a, b) => {
      if (sortOrder === 'name-asc') {
        return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
      }
      if (sortOrder === 'name-desc') {
        return b.name.localeCompare(a.name, undefined, { sensitivity: 'base' });
      }
      const dateA = new Date(a.joiningDate || a.createdAt || 0).getTime();
      const dateB = new Date(b.joiningDate || b.createdAt || 0).getTime();
      return dateB - dateA;
    });
  }, [students, searchQuery, courseFilter, statusFilter, sortOrder, courseMap]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStudents = filteredStudents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' || courseFilter !== 'all' || statusFilter !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setCourseFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
    searchInputRef.current?.focus();
  };

  const handleConfirmDelete = () => {
    if (!studentToDelete) return;
    const deletedName = studentToDelete.name;
    deleteStudent(studentToDelete.id);
    setStudentToDelete(null);
    success(`Student "${deletedName}" has been deleted.`, 'Student Deleted');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">
            Manage student admissions, course enrollments, and academic status.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/students/add" className="btn btn-primary">
            <FiUserPlus />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-box">
            <FiSearch className="search-icon" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              className="input search-input"
              placeholder="Search students by name or ID..."
              aria-label="Search students by name"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="filter-group">
            <select
              className="select filter-select"
              aria-label="Filter by course"
              value={courseFilter}
              onChange={(event) => {
                setCourseFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
              {hasUnassigned && <option value="unassigned">Unassigned</option>}
            </select>

            <select
              className="select filter-select"
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <select
              className="select filter-select"
              aria-label="Sort students"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="name-asc">Name: A → Z</option>
              <option value="name-desc">Name: Z → A</option>
              <option value="newest">Newest Joining</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleClearFilters}
              >
                <FiRotateCcw />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {students.length === 0 ? (
          <EmptyState
            icon={FiUsers}
            title="No students registered yet"
            description="Get started by adding your first student record to the system."
            action={
              <Link to="/students/add" className="btn btn-primary">
                <FiUserPlus />
                <span>Add First Student</span>
              </Link>
            }
          />
        ) : filteredStudents.length === 0 ? (
          <EmptyState
            icon={FiSearch}
            title="No matching students found"
            description="Try adjusting your search query or clearing the selected course and status filters."
            action={
              <button type="button" className="btn btn-secondary" onClick={handleClearFilters}>
                <FiRotateCcw />
                <span>Clear Filters</span>
              </button>
            }
          />
        ) : (
          <>
            <StudentTable
              students={paginatedStudents}
              courseMap={courseMap}
              onRequestDelete={setStudentToDelete}
            />
            <Pagination
              currentPage={safePage}
              totalItems={filteredStudents.length}
              pageSize={PAGE_SIZE}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(studentToDelete)}
        title="Delete Student"
        message={
          studentToDelete
            ? `Are you sure you want to remove "${studentToDelete.name}" (${studentToDelete.studentId})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Student"
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </div>
  );
}
