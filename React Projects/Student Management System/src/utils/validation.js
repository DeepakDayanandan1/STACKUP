const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,18}$/;

export function validateSignup(values) {
  const errors = {};
  const name = values.name?.trim() || '';
  const email = values.email?.trim() || '';
  const password = values.password || '';
  const confirmPassword = values.confirmPassword || '';

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateLogin(values) {
  const errors = {};
  const email = values.email?.trim() || '';
  const password = values.password || '';

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

export function validateStudent(values, existingStudents = [], editingStudentId = null) {
  const errors = {};
  const studentId = values.studentId?.trim() || '';
  const name = values.name?.trim() || '';
  const email = values.email?.trim() || '';
  const phone = values.phone?.trim() || '';
  const gender = values.gender || '';
  const courseId = values.courseId || '';
  const joiningDate = values.joiningDate || '';
  const status = values.status || '';

  if (!studentId) {
    errors.studentId = 'Student ID is required.';
  } else if (!/^[A-Za-z0-9_-]{3,20}$/.test(studentId)) {
    errors.studentId = 'Use 3-20 characters (letters, numbers, - or _).';
  } else {
    const duplicateId = existingStudents.some(
      (student) =>
        student.studentId.toLowerCase() === studentId.toLowerCase() &&
        student.id !== editingStudentId
    );
    if (duplicateId) {
      errors.studentId = 'This Student ID is already assigned.';
    }
  }

  if (!name) {
    errors.name = 'Student name is required.';
  } else if (name.length < 2) {
    errors.name = 'Student name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else {
    const duplicateEmail = existingStudents.some(
      (student) =>
        student.email.toLowerCase() === email.toLowerCase() &&
        student.id !== editingStudentId
    );
    if (duplicateEmail) {
      errors.email = 'A student with this email already exists.';
    }
  }

  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else {
    const digitsOnly = phone.replace(/\D/g, '');
    if (!PHONE_REGEX.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = 'Enter a valid phone number (7-15 digits).';
    }
  }

  if (!gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!courseId) {
    errors.courseId = 'Please select a course.';
  }

  if (!joiningDate) {
    errors.joiningDate = 'Joining date is required.';
  }

  if (!status || !['Active', 'Inactive'].includes(status)) {
    errors.status = 'Please select a valid status.';
  }

  return errors;
}

export function validateCourse(values, existingCourses = [], editingCourseId = null) {
  const errors = {};
  const courseId = values.courseId?.trim() || '';
  const name = values.name?.trim() || '';
  const duration = values.duration?.trim() || '';
  const feeRaw = String(values.fee ?? '').trim();
  const description = values.description?.trim() || '';

  if (!courseId) {
    errors.courseId = 'Course ID is required.';
  } else if (!/^[A-Za-z0-9_-]{3,20}$/.test(courseId)) {
    errors.courseId = 'Use 3-20 characters (letters, numbers, - or _).';
  } else {
    const duplicateId = existingCourses.some(
      (course) =>
        course.courseId.toLowerCase() === courseId.toLowerCase() &&
        course.id !== editingCourseId
    );
    if (duplicateId) {
      errors.courseId = 'This Course ID already exists.';
    }
  }

  if (!name) {
    errors.name = 'Course name is required.';
  } else if (name.length < 2) {
    errors.name = 'Course name must be at least 2 characters.';
  }

  if (!duration) {
    errors.duration = 'Course duration is required.';
  }

  if (!feeRaw) {
    errors.fee = 'Course fee is required.';
  } else {
    const feeNum = Number(feeRaw);
    if (Number.isNaN(feeNum) || feeNum < 0) {
      errors.fee = 'Course fee must be a valid non-negative number.';
    }
  }

  if (!description) {
    errors.description = 'Course description is required.';
  } else if (description.length < 10) {
    errors.description = 'Description must be at least 10 characters.';
  }

  return errors;
}
