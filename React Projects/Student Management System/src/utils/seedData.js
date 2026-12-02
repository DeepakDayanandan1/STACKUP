export const STORAGE_KEYS = {
  USERS: 'sms_users',
  CURRENT_USER: 'sms_current_user',
  STUDENTS: 'sms_students',
  COURSES: 'sms_courses',
  INITIALIZED: 'sms_initialized_v1',
};

export const DEMO_ADMIN_CREDENTIALS = {
  name: 'Alex Morgan',
  email: 'admin@edupulse.edu',
  password: 'Password123',
};

export const INITIAL_USERS = [
  {
    id: 'usr-admin-1',
    name: DEMO_ADMIN_CREDENTIALS.name,
    email: DEMO_ADMIN_CREDENTIALS.email,
    password: DEMO_ADMIN_CREDENTIALS.password,
    role: 'Administrator',
    createdAt: '2026-01-10T09:00:00.000Z',
  },
];

export const INITIAL_COURSES = [
  {
    id: 'crs-101',
    courseId: 'CRS-101',
    name: 'Full-Stack Web Development',
    duration: '6 Months',
    fee: 1499,
    description:
      'Comprehensive training in modern HTML5, CSS3, JavaScript, React, REST APIs, and production deployment workflows.',
    createdAt: '2026-01-12T10:00:00.000Z',
  },
  {
    id: 'crs-102',
    courseId: 'CRS-102',
    name: 'Data Science & Machine Learning',
    duration: '8 Months',
    fee: 1899,
    description:
      'Hands-on program covering Python, statistical modeling, data visualization, supervised learning, and neural networks.',
    createdAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'crs-103',
    courseId: 'CRS-103',
    name: 'UI/UX Product Design',
    duration: '4 Months',
    fee: 999,
    description:
      'Learn user research, wireframing, design systems, interactive prototyping, and usability testing in Figma.',
    createdAt: '2026-01-20T10:00:00.000Z',
  },
  {
    id: 'crs-104',
    courseId: 'CRS-104',
    name: 'Cloud & DevOps Engineering',
    duration: '5 Months',
    fee: 1599,
    description:
      'Master Linux administration, Docker, Kubernetes, CI/CD pipelines, infrastructure as code, and cloud observability.',
    createdAt: '2026-02-01T10:00:00.000Z',
  },
  {
    id: 'crs-105',
    courseId: 'CRS-105',
    name: 'React Native Mobile Apps',
    duration: '4 Months',
    fee: 1299,
    description:
      'Build cross-platform iOS and Android applications using React Native, native device APIs, and app store delivery.',
    createdAt: '2026-02-05T10:00:00.000Z',
  },
];

export const INITIAL_STUDENTS = [
  {
    id: 'stu-1001',
    studentId: 'STU-1001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@student.edu',
    phone: '+1 555-234-8901',
    gender: 'Male',
    courseId: 'crs-101',
    joiningDate: '2026-09-12',
    status: 'Active',
    createdAt: '2026-09-12T08:30:00.000Z',
  },
  {
    id: 'stu-1002',
    studentId: 'STU-1002',
    name: 'Elena Rostova',
    email: 'elena.rostova@student.edu',
    phone: '+1 555-391-4420',
    gender: 'Female',
    courseId: 'crs-102',
    joiningDate: '2026-09-18',
    status: 'Active',
    createdAt: '2026-09-18T09:15:00.000Z',
  },
  {
    id: 'stu-1003',
    studentId: 'STU-1003',
    name: 'Marcus Vance',
    email: 'marcus.vance@student.edu',
    phone: '+1 555-782-1190',
    gender: 'Male',
    courseId: 'crs-104',
    joiningDate: '2026-09-25',
    status: 'Inactive',
    createdAt: '2026-09-25T11:00:00.000Z',
  },
  {
    id: 'stu-1004',
    studentId: 'STU-1004',
    name: 'Priya Nair',
    email: 'priya.nair@student.edu',
    phone: '+1 555-642-7731',
    gender: 'Female',
    courseId: 'crs-101',
    joiningDate: '2026-10-03',
    status: 'Active',
    createdAt: '2026-10-03T10:45:00.000Z',
  },
  {
    id: 'stu-1005',
    studentId: 'STU-1005',
    name: 'Daniel Brooks',
    email: 'daniel.brooks@student.edu',
    phone: '+1 555-908-3342',
    gender: 'Male',
    courseId: 'crs-103',
    joiningDate: '2026-10-14',
    status: 'Active',
    createdAt: '2026-10-14T14:20:00.000Z',
  },
  {
    id: 'stu-1006',
    studentId: 'STU-1006',
    name: 'Sofia Mendoza',
    email: 'sofia.mendoza@student.edu',
    phone: '+1 555-419-6508',
    gender: 'Female',
    courseId: 'crs-102',
    joiningDate: '2026-10-21',
    status: 'Active',
    createdAt: '2026-10-21T09:05:00.000Z',
  },
  {
    id: 'stu-1007',
    studentId: 'STU-1007',
    name: 'Liam OConnor',
    email: 'liam.oconnor@student.edu',
    phone: '+1 555-823-1904',
    gender: 'Male',
    courseId: 'crs-105',
    joiningDate: '2026-11-02',
    status: 'Inactive',
    createdAt: '2026-11-02T16:10:00.000Z',
  },
  {
    id: 'stu-1008',
    studentId: 'STU-1008',
    name: 'Hannah Kim',
    email: 'hannah.kim@student.edu',
    phone: '+1 555-512-9843',
    gender: 'Female',
    courseId: 'crs-103',
    joiningDate: '2026-11-09',
    status: 'Active',
    createdAt: '2026-11-09T13:30:00.000Z',
  },
  {
    id: 'stu-1009',
    studentId: 'STU-1009',
    name: 'Noah Patel',
    email: 'noah.patel@student.edu',
    phone: '+1 555-307-2219',
    gender: 'Male',
    courseId: 'crs-101',
    joiningDate: '2026-11-16',
    status: 'Active',
    createdAt: '2026-11-16T10:00:00.000Z',
  },
  {
    id: 'stu-1010',
    studentId: 'STU-1010',
    name: 'Chloe Bennett',
    email: 'chloe.bennett@student.edu',
    phone: '+1 555-674-5520',
    gender: 'Female',
    courseId: 'crs-104',
    joiningDate: '2026-11-22',
    status: 'Active',
    createdAt: '2026-11-22T15:45:00.000Z',
  },
  {
    id: 'stu-1011',
    studentId: 'STU-1011',
    name: 'Ethan Rivera',
    email: 'ethan.rivera@student.edu',
    phone: '+1 555-290-8176',
    gender: 'Other',
    courseId: 'crs-105',
    joiningDate: '2026-11-27',
    status: 'Active',
    createdAt: '2026-11-27T11:25:00.000Z',
  },
  {
    id: 'stu-1012',
    studentId: 'STU-1012',
    name: 'Zara Al-Mansoor',
    email: 'zara.almansoor@student.edu',
    phone: '+1 555-741-3095',
    gender: 'Female',
    courseId: 'crs-102',
    joiningDate: '2026-12-01',
    status: 'Active',
    createdAt: '2026-12-01T08:50:00.000Z',
  },
];

/**
 * Seed initial LocalStorage state once on first run so the app
 * immediately displays sample courses, students, and a demo admin.
 */
export function ensureSeedData() {
  if (typeof window === 'undefined') return;
  const alreadyInitialized = window.localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  if (alreadyInitialized) return;

  if (window.localStorage.getItem(STORAGE_KEYS.USERS) === null) {
    window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (window.localStorage.getItem(STORAGE_KEYS.COURSES) === null) {
    window.localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(INITIAL_COURSES));
  }
  if (window.localStorage.getItem(STORAGE_KEYS.STUDENTS) === null) {
    window.localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
  }

  window.localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
}
