import { useState } from 'react';
import { ConfirmModal } from '../common/ConfirmModal';
import { FormField } from '../common/FormField';

export function DeleteCourseModal({
  course,
  enrolledCount,
  otherCourses,
  onConfirm,
  onCancel,
}) {
  const [reassignCourseId, setReassignCourseId] = useState('');

  if (!course) return null;

  const message =
    enrolledCount > 0
      ? `"${course.name}" currently has ${enrolledCount} enrolled ${
          enrolledCount === 1 ? 'student' : 'students'
        }. Choose how to handle enrolled students before deleting this course.`
      : `Are you sure you want to delete "${course.name}" (${course.courseId})? This action cannot be undone.`;

  return (
    <ConfirmModal
      isOpen={Boolean(course)}
      title="Delete Course"
      message={message}
      confirmLabel="Delete Course"
      onConfirm={() => onConfirm(reassignCourseId)}
      onCancel={onCancel}
    >
      {enrolledCount > 0 && (
        <div style={{ marginTop: 14 }}>
          <FormField
            label="Enrolled Student Handling"
            htmlFor="reassignCourseId"
            hint="Enrolled students will be updated immediately when the course is deleted."
          >
            <select
              id="reassignCourseId"
              className="select"
              value={reassignCourseId}
              onChange={(event) => setReassignCourseId(event.target.value)}
            >
              <option value="">Mark enrolled students as Unassigned</option>
              {otherCourses.map((alt) => (
                <option key={alt.id} value={alt.id}>
                  Reassign to {alt.name} ({alt.courseId})
                </option>
              ))}
            </select>
          </FormField>
        </div>
      )}
    </ConfirmModal>
  );
}
