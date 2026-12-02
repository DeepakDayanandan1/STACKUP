# EduPulse — Student Management System (React JS)

A responsive, frontend-only **Student Management System** built with **React**, **Vite**, **React Router DOM**, and **Context API**, using browser **LocalStorage** for full client-side persistence (no backend or external database required).

## Features

### 1. Authentication & Route Protection
- Separate **Sign Up** (`/signup`) and **Login** (`/login`) pages with field-level validation and error alerts.
- Registered administrator accounts and active session state stored in `LocalStorage` (`sms_users` and `sms_current_user`).
- **Protected routes** block unauthenticated visitors from accessing `/dashboard`, `/students/*`, and `/courses/*`.
- **Public route guards** prevent logged-in administrators from returning to `/login` or `/signup`.
- One-click **Demo Admin** credential auto-fill on `/login` (`admin@edupulse.edu` / `Password123`) plus **Logout** from the sidebar.

### 2. Dashboard Summary (`/dashboard`)
- Live KPI cards for **Total Students**, **Total Courses**, **Active Students**, and **Inactive Students**.
- **Recently Added Students** table with quick profile navigation.
- **Courses Overview** widget displaying student enrollment counts per course.

### 3. Student Management (`/students`)
- Full CRUD operations: **Add Student** (`/students/add`), **View All Students** (`/students`), **Student Details** (`/students/:id`), **Edit Student** (`/students/edit/:id`), and **Delete** with confirmation modal.
- Required student fields: `Student ID`, `Student Name`, `Email`, `Phone Number`, `Gender`, `Course`, `Joining Date`, and `Status` (`Active` / `Inactive`).
- Real-time **Search** by student name or ID, **Filter** by course and status, **Alphabetical Sort** (`A → Z`, `Z → A`, or `Newest Joining`), and **Pagination**.
- Contextual empty states for zero records and zero search/filter matches.

### 4. Course Management (`/courses`)
- Full CRUD operations: **Course List** (`/courses`), **Add Course** (`/courses/add`), **Edit Course** (`/courses/edit/:id`), **Course Details & Enrolled Students** (`/courses/:id`), and **Delete Course**.
- Required course fields: `Course ID`, `Course Name`, `Course Duration`, `Course Fee`, and `Course Description`.
- **Safe deletion for courses with enrolled students**: when deleting a course with active enrollments, the confirmation modal lets the administrator reassign enrolled students to another course or mark them as `Unassigned`.

### 5. UX & Responsiveness
- Toast notifications (`success`, `error`, `info`) for feedback after operations.
- Confirmation dialogs before deleting records.
- Responsive layout across desktop, tablet, and mobile viewports with a collapsible mobile navigation drawer.

---

## Routes

| Page | Route | Access |
| --- | --- | --- |
| Login | `/login` | Public only |
| Sign Up | `/signup` | Public only |
| Dashboard | `/dashboard` | Protected |
| Student List | `/students` | Protected |
| Add Student | `/students/add` | Protected |
| Student Details | `/students/:id` | Protected |
| Edit Student | `/students/edit/:id` | Protected |
| Course List | `/courses` | Protected |
| Add Course | `/courses/add` | Protected |
| Course Details & Enrolled Students | `/courses/:id` | Protected |
| Edit Course | `/courses/edit/:id` | Protected |

---

## Project Structure

```text
src/
├── components/
│   ├── common/          # ConfirmModal, EmptyState, FormField, Pagination, StatCard, StatusBadge, ToastContainer
│   ├── courses/         # CourseCard, CourseForm, DeleteCourseModal
│   ├── layout/          # Layout, Navbar, ProtectedRoute, PublicRoute, Sidebar
│   └── students/        # StudentForm, StudentTable
├── context/
│   ├── contexts.js      # AuthContext, DataContext, ToastContext
│   ├── AuthContext.jsx  # Authentication state & LocalStorage user management
│   ├── DataContext.jsx  # Student & Course CRUD state synced to LocalStorage
│   └── ToastContext.jsx # Notification queue & auto-dismiss timers
├── hooks/
│   ├── useAuth.js
│   ├── useData.js
│   ├── useLocalStorage.js
│   └── useToast.js
├── pages/
│   ├── auth/            # LoginPage, SignupPage
│   ├── courses/         # CourseListPage, AddCoursePage, EditCoursePage, CourseDetailsPage
│   ├── dashboard/       # DashboardPage
│   ├── students/        # StudentListPage, AddStudentPage, EditStudentPage, StudentDetailsPage
│   └── NotFoundPage.jsx
├── utils/
│   ├── formatters.js    # Currency, date, initials, and sequential ID helpers
│   ├── seedData.js      # Initial demo courses, students, and admin user
│   └── validation.js    # Form validation rules for auth, students, and courses
├── App.jsx              # Router configuration & providers
├── index.css            # Responsive design tokens and application styles
└── main.jsx
```

---

## React Concepts & Technologies Used

- **React 19 + Vite**: Modular functional components and fast HMR builds.
- **React Router DOM**: Declarative nested routing (`Layout`, `Outlet`), dynamic route params (`:id`), and route guards (`ProtectedRoute`, `PublicRoute`).
- **Context API**: Shared global state across the app (`AuthContext`, `DataContext`, `ToastContext`).
- **React Hooks**:
  - `useState` for form inputs, filters, pagination, and modal toggles.
  - `useEffect` for LocalStorage syncing, focus on mount, and keyboard Escape handling.
  - `useContext` via custom hooks (`useAuth`, `useData`, `useToast`).
  - `useRef` for focusing inputs on auth/search/error validation and managing toast timers.
  - `useMemo` & `useCallback` for derived filtered/sorted student lists and memoized actions.
  - Custom `useLocalStorage` hook for persistent client-side storage.
- **React Icons**: Clean iconography (`react-icons/fi`).

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

### Setup & Run Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

3. **Lint & build for production**
   ```bash
   npm run lint
   npm run build
   ```

### Demo Credentials
On first launch, sample courses, students, and a default administrator account are seeded into `LocalStorage`:
- **Email:** `admin@edupulse.edu`
- **Password:** `Password123`

You can also create your own administrator account on the **Sign Up** page (`/signup`).
