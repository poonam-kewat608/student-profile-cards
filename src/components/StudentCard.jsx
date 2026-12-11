function StudentCard({ name, course, year, email }) {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default StudentCard;