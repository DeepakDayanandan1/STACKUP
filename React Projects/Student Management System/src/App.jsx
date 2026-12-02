import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastContainer } from './components/common/ToastContainer';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { PublicRoute } from './components/layout/PublicRoute';
import { Layout } from './components/layout/Layout';

import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { StudentListPage } from './pages/students/StudentListPage';
import { AddStudentPage } from './pages/students/AddStudentPage';
import { StudentDetailsPage } from './pages/students/StudentDetailsPage';
import { EditStudentPage } from './pages/students/EditStudentPage';
import { CourseListPage } from './pages/courses/CourseListPage';
import { AddCoursePage } from './pages/courses/AddCoursePage';
import { CourseDetailsPage } from './pages/courses/CourseDetailsPage';
import { EditCoursePage } from './pages/courses/EditCoursePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <DataProvider>
            <ToastContainer />
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route
                path="/signup"
                element={
                  <PublicRoute>
                    <SignupPage />
                  </PublicRoute>
                }
              />

              <Route
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/students" element={<StudentListPage />} />
                <Route path="/students/add" element={<AddStudentPage />} />
                <Route path="/students/:id" element={<StudentDetailsPage />} />
                <Route path="/students/edit/:id" element={<EditStudentPage />} />
                <Route path="/courses" element={<CourseListPage />} />
                <Route path="/courses/add" element={<AddCoursePage />} />
                <Route path="/courses/:id" element={<CourseDetailsPage />} />
                <Route path="/courses/edit/:id" element={<EditCoursePage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </DataProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
