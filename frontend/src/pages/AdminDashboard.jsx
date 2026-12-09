
import { useState } from "react";

function AdminDashboard() {
    const [teachers, setTeachers] = useState(
        JSON.parse(localStorage.getItem("teachers") || "[]")
    );

    const [students, setStudents] = useState(
        JSON.parse(localStorage.getItem("students") || "[]")
    );

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Teacher");

    const [exam, setExam] = useState(
        JSON.parse(localStorage.getItem("examData") || "null")
    );

    function addUser() {
        if (!name.trim() || !email.trim()) {
            alert("Please enter name and email");
            return;
        }

        const user = { name, email };

        if (role === "Teacher") {
            const updated = [...teachers, user];
            setTeachers(updated);
            localStorage.setItem("teachers", JSON.stringify(updated));
        } else {
            const updated = [...students, user];
            setStudents(updated);
            localStorage.setItem("students", JSON.stringify(updated));
        }

        setName("");
        setEmail("");
        alert(role + " added successfully!");
    }

    function deleteUser(userEmail, userRole) {
        if (userRole === "Teacher") {
            const updated = teachers.filter(u => u.email !== userEmail);
            setTeachers(updated);
            localStorage.setItem("teachers", JSON.stringify(updated));
        } else {
            const updated = students.filter(u => u.email !== userEmail);
            setStudents(updated);
            localStorage.setItem("students", JSON.stringify(updated));
        }
    }

    function deleteExam() {
        if (window.confirm("Are you sure you want to delete this exam?")) {
            localStorage.removeItem("examData");
            localStorage.removeItem("examResult");
            setExam(null);
            alert("Examination deleted successfully!");
        }
    }

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Admin Dashboard</h2>
            <p>Welcome, Admin!</p>

            <div className="card">
                <h3>Add New User</h3>

                <select value={role} onChange={e => setRole(e.target.value)}>
                    <option value="Teacher">Teacher</option>
                    <option value="Student">Student</option>
                </select>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <button onClick={addUser}>Add User</button>
            </div>

            <div className="card">
                <h3>Manage Teachers ({teachers.length})</h3>

                {teachers.map((user, i) => (
                    <div key={i}>
                        <p>{user.name} - {user.email}</p>
                        <button onClick={() => deleteUser(user.email, "Teacher")}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3>Manage Students ({students.length})</h3>

                {students.map((user, i) => (
                    <div key={i}>
                        <p>{user.name} - {user.email}</p>
                        <button onClick={() => deleteUser(user.email, "Student")}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3>Examination Management</h3>

                {exam ? (
                    <>
                        <h4>{exam.examName}</h4>
                        <p>Subject: {exam.subject}</p>
                        <p>Date: {exam.examDate}</p>
                        <p>Start Time: {exam.startTime}</p>
                        <p>Duration: {exam.duration} minutes</p>
                        <p>Total Marks: {exam.totalMarks}</p>
                        <p>Questions: {exam.questions.length}</p>

                        <button onClick={deleteExam}>
                            Delete Examination
                        </button>
                    </>
                ) : (
                    <p>No examinations available.</p>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;

