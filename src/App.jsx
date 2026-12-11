import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      course: "B.Tech CSE",
      year: "3rd Year",
      email: "rahul@gmail.com"
    },
    {
      id: 2,
      name: "Priya Singh",
      course: "BCA",
      year: "2nd Year",
      email: "priya@gmail.com"
    },
    {
      id: 3,
      name: "Aman Verma",
      course: "B.Tech IT",
      year: "3rd Year",
      email: "aman@gmail.com"
    }
  ];

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Our Students</h2>

        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              course={student.course}
              year={student.year}
              email={student.email}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;