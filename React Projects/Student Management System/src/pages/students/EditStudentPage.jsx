import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiUserX } from 'react-icons/fi';
import { useData } from '../../hooks/useData';
import { useToast } from '../../hooks/useToast';
import { StudentForm } from '../../components/students/StudentForm';
import { EmptyState } from '../../components/common/EmptyState';

export function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, courses, getStudentById, updateStudent } = useData();
  const { success } = useToast();

  const student = getStudentById(id);

  if (!student) {
    return (
      <div className="card">
        <EmptyState
          icon={FiUserX}
          title="Student record not found"
          description="The requested student record does not exist or may have been deleted."
          action={
            <Link to="/students" className="btn btn-primary">
              <FiArrowLeft />
              <span>Return to Student List</span>
            </Link>
          }
        />
      </div>
    );
  }

  const handleSubmit = (values) => {
    updateStudent(student.id, values);
    success(`Updated details for "${values.name}".`, 'Student Updated');
    navigate(`/students/${student.id}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Student</h1>
          <p className="page-subtitle">
            Update academic and contact information for {student.name} ({student.studentId}).
          </p>
        </div>
        <div className="page-actions">
          <Link to={`/students/${student.id}`} className="btn btn-secondary">
            <FiArrowLeft />
            <span>Back to Details</span>
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Edit Information</h2>
        </div>
        <div className="card-body">
          <StudentForm
            key={student.id}
            initialValues={{
              studentId: student.studentId,
              name: student.name,
              email: student.email,
              phone: student.phone,
              gender: student.gender,
              courseId: student.courseId,
              joiningDate: student.joiningDate,
              status: student.status,
            }}
            courses={courses}
            existingStudents={students}
            editingStudentId={student.id}
            submitLabel="Save Changes"
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/students/${student.id}`)}
          />
        </div>
      </div>
    </div>
  );
}
