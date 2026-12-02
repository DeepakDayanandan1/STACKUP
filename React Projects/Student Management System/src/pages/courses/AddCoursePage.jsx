import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { CourseForm } from '../../components/courses/CourseForm';
import { generateNextId } from '../../utils/formatters';

export function AddCoursePage() {
  const navigate = useNavigate();
  const { courses, addCourse } = useData();
  const { success } = useToast();

  const initialValues = useMemo(
    () => ({
      courseId: generateNextId('CRS', courses, 'courseId', 101),
      name: '',
      duration: '',
      fee: '',
      description: '',
    }),
    [courses]
  );

  const handleSubmit = (values) => {
    const created = addCourse(values);
    success(`Course "${created.name}" (${created.courseId}) added.`, 'Course Created');
    navigate('/courses');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Course</h1>
          <p className="page-subtitle">Define a new course offering in your catalog.</p>
        </div>
        <div className="page-actions">
          <Link to="/courses" className="btn btn-secondary">
            <FiArrowLeft />
            <span>Back to Courses</span>
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Course Details</h2>
        </div>
        <div className="card-body">
          <CourseForm
            initialValues={initialValues}
            existingCourses={courses}
            submitLabel="Create Course"
            onSubmit={handleSubmit}
            onCancel={() => navigate('/courses')}
          />
        </div>
      </div>
    </div>
  );
}
