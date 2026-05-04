import { Routes, Route } from "react-router-dom";
import { AuthProvider} from "./assets/components/auth/AuthContext";
import { ProtectedRoute } from "./assets/components/auth/ProtectedRoute";
import AuthPage from "./assets/components/auth/AuthPage";
import Admin from "./assets/components/Admin/Admin";
import Teacher from "./assets/components/Teacher/Teacher";
import Student from "./assets/components/Student/Student";

import StudentCollage from "./assets/components/Student/StudentCollage/StudentCollage";
import StudentClasses from "./assets/components/Student/StudentClasses/StudentClasses";
import Petitions from "./assets/components/Petitions/Petitions";
import Proclamations from "./assets/components/Proclamations/Proclamations";
import GetClasses from "./assets/components/Student/GetClasses/GetClasses";
import Exams from "./assets/components/Exams/Exams";
import ForgotPassword from "./assets/components/Login/ForgotPassword";
import ResetPassword from "./assets/components/Login/ResetPassword";
import BookSytem from "./assets/components/Booksytem/Booksytem";
import TextAndFiles from "./assets/components/TextAndFiles/TextAndFiles";
import RoleLayout from "./assets/components/auth/RoleLayout";

function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<AuthPage />} />
        <Route path="/forgot-password" element={<ForgotPassword></ForgotPassword>} />
        <Route path="/reset-password" element={<ResetPassword></ResetPassword>} />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="Admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* TEACHER */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="Teacher">
              <Teacher />
            </ProtectedRoute>
          }
        />

<Route
  path="/chat/:eventId"
  element={
    <RoleLayout>
      <TextAndFiles />
    </RoleLayout>
  }
/>

        <Route
  path="/onlinebooks"
  element={
    <ProtectedRoute role={["Teacher", "Student"]}>
      <RoleLayout>
      <BookSytem />
      </RoleLayout>
    </ProtectedRoute>
  }
/>

        {/* STUDENT MAIN */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="Student">
              <Student />
            </ProtectedRoute>
          }
        />


        <Route
          path="/student/kollegiumjelentkezes"
          element={
            <ProtectedRoute role="Student">
              <StudentCollage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/kerelmek"
          element={
            <ProtectedRoute role="Student">
              <Petitions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/nyilatkozatok"
          element={
            <ProtectedRoute role="Student">
              <Proclamations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/targyfelveteli"
          element={
            <ProtectedRoute role="Student">
              <GetClasses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/vizsgafelvetel"
          element={
            <ProtectedRoute role="Student">
              <Exams />
            </ProtectedRoute>
          }
        />

      </Routes>
    </AuthProvider>
  );
}

export default App;