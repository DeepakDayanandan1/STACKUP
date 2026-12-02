import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiSave, FiX } from 'react-icons/fi';
import { FormField } from '../common/FormField';
import { validateStudent } from '../../utils/validation';

export function StudentForm({
  initialValues,
  courses,
  existingStudents,
  editingStudentId = null,
  submitLabel = 'Save Student',
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(values, existingStudents, editingStudentId);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const field = formRef.current?.elements?.namedItem(firstErrorKey);
      if (field && typeof field.focus === 'function') {
        field.focus();
      }
      return;
    }

    onSubmit(values);
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      {courses.length === 0 && (
        <div className="alert-banner alert-warning" role="alert">
          <FiAlertTriangle style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            No courses are available yet. Please{' '}
            <Link to="/courses/add" style={{ fontWeight: 700, textDecoration: 'underline' }}>
              create a course first
            </Link>{' '}
            before enrolling a student.
          </div>
        </div>
      )}

      <div className="form-grid">
        <FormField
          label="Student ID"
          htmlFor="studentId"
          required
          error={errors.studentId}
          hint="Unique identifier (e.g. STU-1013)"
        >
          <input
            id="studentId"
            name="studentId"
            type="text"
            className={`input ${errors.studentId ? 'has-error' : ''}`}
            value={values.studentId}
            onChange={handleChange}
            placeholder="e.g. STU-1013"
          />
        </FormField>

        <FormField label="Student Name" htmlFor="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            className={`input ${errors.name ? 'has-error' : ''}`}
            value={values.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </FormField>

        <FormField label="Email Address" htmlFor="email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            className={`input ${errors.email ? 'has-error' : ''}`}
            value={values.email}
            onChange={handleChange}
            placeholder="student@example.edu"
          />
        </FormField>

        <FormField label="Phone Number" htmlFor="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`input ${errors.phone ? 'has-error' : ''}`}
            value={values.phone}
            onChange={handleChange}
            placeholder="+1 555-234-5678"
          />
        </FormField>

        <FormField label="Gender" htmlFor="gender" required error={errors.gender}>
          <select
            id="gender"
            name="gender"
            className={`select ${errors.gender ? 'has-error' : ''}`}
            value={values.gender}
            onChange={handleChange}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </FormField>

        <FormField label="Course" htmlFor="courseId" required error={errors.courseId}>
          <select
            id="courseId"
            name="courseId"
            className={`select ${errors.courseId ? 'has-error' : ''}`}
            value={values.courseId}
            onChange={handleChange}
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name} ({course.courseId})
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Joining Date" htmlFor="joiningDate" required error={errors.joiningDate}>
          <input
            id="joiningDate"
            name="joiningDate"
            type="date"
            className={`input ${errors.joiningDate ? 'has-error' : ''}`}
            value={values.joiningDate}
            onChange={handleChange}
          />
        </FormField>

        <FormField label="Status" htmlFor="status" required error={errors.status}>
          <select
            id="status"
            name="status"
            className={`select ${errors.status ? 'has-error' : ''}`}
            value={values.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </FormField>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          <FiX />
          <span>Cancel</span>
        </button>
        <button type="submit" className="btn btn-primary" disabled={courses.length === 0}>
          <FiSave />
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
