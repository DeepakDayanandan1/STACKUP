import { useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { StudentForm } from '../../components/students/StudentForm';
import { generateNextId } from '../../utils/formatters';

export function AddStudentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { students, courses, addStudent } = useData();
  const { success } = useToast();

  const defaultCourseId = location.state?.defaultCourseId || courses[0]?.id || '';
  const today = new Date().toISOString().split('T')[0];

  const initialValues = useMemo(
    () => ({
      studentId: generateNextId('STU', students, 'studentId', 1001),
      name: '',
      email: '',
      phone: '',
      gender: '',
      courseId: defaultCourseId,
      joiningDate: today,
      status: 'Active',
    }),
    [students, defaultCourseId, today]
  );

  const handleSubmit = (values) => {
    const created = addStudent(values);
    success(`Student "${created.name}" (${created.studentId}) added.`, 'Student Created');
    navigate('/students');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Student</h1>
          <p className="page-subtitle">
            Register a new student record and assign them to an active course.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/students" className="btn btn-secondary">
            <FiArrowLeft />
            <span>Back to Students</span>
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Student Information</h2>
        </div>
        <div className="card-body">
          <StudentForm
            initialValues={initialValues}
            courses={courses}
            existingStudents={students}
            submitLabel="Create Student"
            onSubmit={handleSubmit}
            onCancel={() => navigate('/students')}
          />
        </div>
      </div>
    </div>
  );
}
