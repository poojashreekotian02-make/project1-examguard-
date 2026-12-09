
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function StudentDashboard() {
    const navigate = useNavigate();

    const [exam] = useState(() => {
        const savedExam = localStorage.getItem("examData");
        return savedExam ? JSON.parse(savedExam) : null;
    });

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Student Dashboard</h2>
            <p>Welcome, Student!</p>

            <div className="card">
                <h3>Available Examination</h3>

                {exam ? (
                    <>
                        <h3>{exam.examName}</h3>
                        <p>Subject: {exam.subject}</p>
                        <p>Date: {exam.examDate}</p>
                        <p>Start Time: {exam.startTime}</p>
                        <p>Duration: {exam.duration} minutes</p>
                        <p>Total Marks: {exam.totalMarks}</p>

                        <button onClick={() => navigate("/instructions")}>
                            View Instructions
                        </button>
                    </>
                ) : (
                    <p>No examinations available.</p>
                )}
            </div>
        </div>
    );
}

export default StudentDashboard;
