import { useState } from "react";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import AssignmentsPage from "./pages/AssignmentsPage.jsx";
import NavBar from "./components/NavBar.jsx";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  // When logged in
  if (!user) {
    return (
      <LoginPage
        onLogin={(username) => {
          setUser(username);
          setPage("dashboard");
        }}
      />
    );
  }

  return (
    <>
      {/* Top Navigation */}
      <NavBar onNavigate={setPage} user={user} onLogout={() => {
        setUser(null);
        setPage("login");
      }} />

      {/* Main App Pages */}
      <div className="page">
        {page === "dashboard" && <Dashboard user={user} />}
        {page === "courses" && <CoursesPage user={user} />}
        {page === "assignments" && <AssignmentsPage user={user} />}
      </div>
    </>
  );
}
