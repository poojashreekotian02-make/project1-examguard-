
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
    const navigate = useNavigate();
    const [examName, setExamName] = useState("");

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Teacher Dashboard</h2>
            <p>Welcome, Teacher!</p>

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Create Examination</h3>
                    <p>Create and manage your exams.</p>
                    <input
                        type="text"
                        placeholder="Enter exam name"
                        value={examName}
                        onChange={(e) => setExamName(e.target.value)}
                    />
                    <button onClick={() => navigate("/create-exam")}>
                        Create Exam
                    </button>
                </div>

                <div className="card">
                    <h3>Upload Questions</h3>
                    <p>Upload questions using Excel or manually.</p>
                    <button onClick={() => navigate("/create-exam")}>
                        Add Questions
                    </button>
                </div>

                <div className="card">
                    <h3>View Results</h3>
                    <p>Check student examination results.</p>
                    <button onClick={() => navigate("/teacher-results")}>
                        View Results
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TeacherDashboard;
