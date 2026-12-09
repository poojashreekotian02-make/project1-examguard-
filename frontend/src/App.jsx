
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import "./App.css";

import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import CreateExam from "./pages/CreateExam";
import StudentDashboard from "./pages/StudentDashboard";
import ExamInstructions from "./pages/ExamInstructions";
import StartExam from "./pages/StartExam";
import Result from "./pages/Result";
import TeacherResults from "./pages/TeacherResults";

function Login({ onLogin }) {
  const [role, setRole] = useState("Student");

  return (
    <div className="container">
      <div className="login-box">
        <h1>ExamGuard</h1>
        <p>Secure Online Examination System</p>
        <h2>Welcome Back!</h2>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Student</option>
          <option>Teacher</option>
          <option>Admin</option>
        </select>

        <button onClick={() => onLogin(role)}>Login</button>
      </div>
    </div>
  );
}

function App() {
  const [role, setRole] = useState("");

  return (
    <BrowserRouter>
      {role === "" ? (
        <Login onLogin={setRole} />
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              role === "Teacher" ? (
                <TeacherDashboard />
              ) : role === "Student" ? (
                <StudentDashboard />
              ) : (
                <AdminDashboard />
              )
            }
          />

          <Route
            path="/create-exam"
            element={
              role === "Teacher" ? <CreateExam /> : <Navigate to="/" />
            }
          />

          <Route
            path="/instructions"
            element={
              role === "Student" ? <ExamInstructions /> : <Navigate to="/" />
            }
          />

          <Route
            path="/start-exam"
            element={
              role === "Student" ? <StartExam /> : <Navigate to="/" />
            }
          />

          <Route
            path="/result"
            element={
              role === "Student" ? <Result /> : <Navigate to="/" />
            }
          />

          <Route
            path="/teacher-results"
            element={
              role === "Teacher" ? <TeacherResults /> : <Navigate to="/" />
            }
          />

        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
