import { useCallback } from 'react';
import { DataContext } from './contexts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  STORAGE_KEYS,
  INITIAL_STUDENTS,
  INITIAL_COURSES,
  ensureSeedData,
} from '../utils/seedData';

ensureSeedData();

export function DataProvider({ children }) {
  const [students, setStudents] = useLocalStorage(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
  const [courses, setCourses] = useLocalStorage(STORAGE_KEYS.COURSES, INITIAL_COURSES);

  const addStudent = useCallback(
    (studentInput) => {
      const newStudent = {
        ...studentInput,
        id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        studentId: studentInput.studentId.trim(),
        name: studentInput.name.trim(),
        email: studentInput.email.trim(),
        phone: studentInput.phone.trim(),
        createdAt: new Date().toISOString(),
      };
      setStudents((prev) => [newStudent, ...prev]);
      return newStudent;
    },
    [setStudents]
  );

  const updateStudent = useCallback(
    (id, updates) => {
      let updatedRecord = null;
      setStudents((prev) =>
        prev.map((student) => {
          if (student.id !== id) return student;
          updatedRecord = {
            ...student,
            ...updates,
            studentId: updates.studentId.trim(),
            name: updates.name.trim(),
            email: updates.email.trim(),
            phone: updates.phone.trim(),
            updatedAt: new Date().toISOString(),
          };
          return updatedRecord;
        })
      );
      return updatedRecord;
    },
    [setStudents]
  );

  const deleteStudent = useCallback(
    (id) => {
      setStudents((prev) => prev.filter((student) => student.id !== id));
    },
    [setStudents]
  );

  const getStudentById = useCallback(
    (id) => students.find((student) => student.id === id) || null,
    [students]
  );

  const addCourse = useCallback(
    (courseInput) => {
      const newCourse = {
        ...courseInput,
        id: `crs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        courseId: courseInput.courseId.trim(),
        name: courseInput.name.trim(),
        duration: courseInput.duration.trim(),
        fee: Number(courseInput.fee),
        description: courseInput.description.trim(),
        createdAt: new Date().toISOString(),
      };
      setCourses((prev) => [newCourse, ...prev]);
      return newCourse;
    },
    [setCourses]
  );

  const updateCourse = useCallback(
    (id, updates) => {
      let updatedRecord = null;
      setCourses((prev) =>
        prev.map((course) => {
          if (course.id !== id) return course;
          updatedRecord = {
            ...course,
            ...updates,
            courseId: updates.courseId.trim(),
            name: updates.name.trim(),
            duration: updates.duration.trim(),
            fee: Number(updates.fee),
            description: updates.description.trim(),
            updatedAt: new Date().toISOString(),
          };
          return updatedRecord;
        })
      );
      return updatedRecord;
    },
    [setCourses]
  );

  const deleteCourse = useCallback(
    (id, { reassignCourseId = '' } = {}) => {
      setCourses((prev) => prev.filter((course) => course.id !== id));
      setStudents((prev) =>
        prev.map((student) =>
          student.courseId === id ? { ...student, courseId: reassignCourseId } : student
        )
      );
    },
    [setCourses, setStudents]
  );

  const getCourseById = useCallback(
    (id) => courses.find((course) => course.id === id) || null,
    [courses]
  );

  const getStudentsByCourse = useCallback(
    (courseId) => students.filter((student) => student.courseId === courseId),
    [students]
  );

  const resetDemoData = useCallback(() => {
    setCourses(INITIAL_COURSES);
    setStudents(INITIAL_STUDENTS);
  }, [setCourses, setStudents]);

  return (
    <DataContext.Provider
      value={{
        students,
        courses,
        addStudent,
        updateStudent,
        deleteStudent,
        getStudentById,
        addCourse,
        updateCourse,
        deleteCourse,
        getCourseById,
        getStudentsByCourse,
        resetDemoData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
