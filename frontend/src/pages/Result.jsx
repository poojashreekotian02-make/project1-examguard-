
import { useNavigate } from "react-router-dom";

function Result() {
    const navigate = useNavigate();

    const exam = JSON.parse(localStorage.getItem("examData"));
    const result = JSON.parse(localStorage.getItem("examResult"));

    if (!exam || !result) {
        return (
            <div className="dashboard">
                <h2>No result available.</h2>
            </div>
        );
    }

    let score = 0;
    let attempted = 0;

    exam.questions.forEach((q, i) => {
        if (result.answers[i] !== undefined &&
            result.answers[i] !== "") {
            attempted++;
        }

        if (q.type === "MCQ" &&
            result.answers[i] === q.answer) {
            score += Number(q.marks);
        }
    });

    const passed = score >= exam.passingMarks;

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Examination Result</h2>

            <div className="card">
                <h3>{exam.examName}</h3>

                <p>Total Questions: {exam.questions.length}</p>
                <p>Attempted: {attempted}</p>
                <p>Unattempted: {exam.questions.length - attempted}</p>
                <p>Total Marks: {exam.totalMarks}</p>
                <p>Marks Obtained: {score}</p>
                <p>Tab Switches: {result.tabSwitches || 0}</p>

                <h3>{passed ? "Congratulations! You Passed" : "You Failed"}</h3>

                <button onClick={() => navigate("/")}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default Result;

