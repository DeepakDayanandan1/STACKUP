import { useState, useRef } from 'react';
import { FiSave, FiX } from 'react-icons/fi';
import { FormField } from '../common/FormField';
import { validateCourse } from '../../utils/validation';

export function CourseForm({
  initialValues,
  existingCourses,
  editingCourseId = null,
  submitLabel = 'Save Course',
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
    const validationErrors = validateCourse(values, existingCourses, editingCourseId);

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
      <div className="form-grid">
        <FormField
          label="Course ID"
          htmlFor="courseId"
          required
          error={errors.courseId}
          hint="Unique code (e.g. CRS-106)"
        >
          <input
            id="courseId"
            name="courseId"
            type="text"
            className={`input ${errors.courseId ? 'has-error' : ''}`}
            value={values.courseId}
            onChange={handleChange}
            placeholder="e.g. CRS-106"
          />
        </FormField>

        <FormField label="Course Name" htmlFor="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            className={`input ${errors.name ? 'has-error' : ''}`}
            value={values.name}
            onChange={handleChange}
            placeholder="e.g. Cybersecurity Fundamentals"
          />
        </FormField>

        <FormField
          label="Course Duration"
          htmlFor="duration"
          required
          error={errors.duration}
          hint="e.g. 6 Months, 12 Weeks, 1 Year"
        >
          <input
            id="duration"
            name="duration"
            type="text"
            className={`input ${errors.duration ? 'has-error' : ''}`}
            value={values.duration}
            onChange={handleChange}
            placeholder="e.g. 6 Months"
          />
        </FormField>

        <FormField
          label="Course Fee (USD)"
          htmlFor="fee"
          required
          error={errors.fee}
          hint="Enter numeric fee amount"
        >
          <input
            id="fee"
            name="fee"
            type="number"
            min="0"
            step="1"
            className={`input ${errors.fee ? 'has-error' : ''}`}
            value={values.fee}
            onChange={handleChange}
            placeholder="e.g. 1200"
          />
        </FormField>

        <FormField
          label="Course Description"
          htmlFor="description"
          required
          error={errors.description}
          fullWidth
        >
          <textarea
            id="description"
            name="description"
            className={`textarea ${errors.description ? 'has-error' : ''}`}
            value={values.description}
            onChange={handleChange}
            placeholder="Provide a short summary of what this course covers..."
          />
        </FormField>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          <FiX />
          <span>Cancel</span>
        </button>
        <button type="submit" className="btn btn-primary">
          <FiSave />
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
