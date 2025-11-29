import { useData } from "../context/DataContext.jsx";

export default function CoursesPage() {
  const { data } = useData();

  return (
    <div className="page">
      <h1>📘 Courses</h1>

      {data.courses.map((c) => (
        <div key={c.id} className="card">
          <h3>{c.title}</h3>
          <p>{c.description}</p>
          <small>Category: {c.category}</small>
        </div>
      ))}
    </div>
  );
}
