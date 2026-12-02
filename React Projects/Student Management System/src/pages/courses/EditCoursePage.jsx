import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiBookOpen } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { CourseForm } from '../../components/courses/CourseForm';
import { EmptyState } from '../../components/common/EmptyState';

export function EditCoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, getCourseById, updateCourse } = useData();
  const { success } = useToast();

  const course = getCourseById(id);

  if (!course) {
    return (
      <div className="card">
        <EmptyState
          icon={FiBookOpen}
          title="Course not found"
          description="The requested course does not exist or may have been deleted."
          action={
            <Link to="/courses" className="btn btn-primary">
              <FiArrowLeft />
              <span>Return to Courses</span>
            </Link>
          }
        />
      </div>
    );
  }

  const handleSubmit = (values) => {
    updateCourse(course.id, values);
    success(`Updated course "${values.name}".`, 'Course Updated');
    navigate(`/courses/${course.id}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Course</h1>
          <p className="page-subtitle">
            Update curriculum metadata for {course.name} ({course.courseId}).
          </p>
        </div>
        <div className="page-actions">
          <Link to={`/courses/${course.id}`} className="btn btn-secondary">
            <FiArrowLeft />
            <span>Back to Course</span>
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Edit Course Information</h2>
        </div>
        <div className="card-body">
          <CourseForm
            key={course.id}
            initialValues={{
              courseId: course.courseId,
              name: course.name,
              duration: course.duration,
              fee: String(course.fee),
              description: course.description,
            }}
            existingCourses={courses}
            editingCourseId={course.id}
            submitLabel="Save Changes"
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/courses/${course.id}`)}
          />
        </div>
      </div>
    </div>
  );
}
