export default function NavBar({ user, onNavigate, onLogout }) {
  return (
    <nav className="navbar">
      <h2>📚 LMS</h2>
      <div>
        <button onClick={() => onNavigate("dashboard")}>Dashboard</button>
        <button onClick={() => onNavigate("courses")}>Courses</button>
        <button onClick={() => onNavigate("assignments")}>Assignments</button>
        <button onClick={onLogout}>Logout</button>
      </div>
      <span>👋 {user}</span>
    </nav>
  );
}
