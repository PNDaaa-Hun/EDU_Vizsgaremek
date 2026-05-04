import { useAuth } from "../auth/AuthContext";
import Header from "../Header/Header";
import TeacherHeader from "../Teacher/TeacherHeader/TeacherHeader";

function RoleLayout({ children }) {
  const { user } = useAuth();

  if (!user) return null;

  const role = user.role?.toLowerCase();

  return (
    <>
      {role === "student" && <Header />}
      {role === "teacher" && <TeacherHeader />}

      {children}
    </>
  );
}

export default RoleLayout;