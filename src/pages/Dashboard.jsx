export default function Dashboard({ user }) {
  return (
    <div className="page">
      <h1>🚀 Dashboard</h1>

      <div className="card">
        <h3>Welcome, {user} 👋</h3>
        <p>You are now in the futuristic learning environment.</p>
      </div>

      <div className="card">
        <h3>📚 Courses</h3>
        <p>Continue your learning journey.</p>
      </div>

      <div className="card">
        <h3>📝 Assignments</h3>
        <p>Submit and track your progress.</p>
      </div>
    </div>
  );
}
