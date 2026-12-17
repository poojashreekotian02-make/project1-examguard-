
import { useNavigate } from "react-router-dom";

function ExamInstructions() {
    const navigate = useNavigate();

    const exam = JSON.parse(localStorage.getItem("examData"));

    if (!exam) {
        return <div className="dashboard">
            <h2>No examination available.</h2>
        </div>;
    }

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Examination Instructions</h2>

            <div className="card">
                <h3>{exam.examName}</h3>
                <p>Subject: {exam.subject}</p>
                <p>Duration: {exam.duration} minutes</p>
                <p>Total Marks: {exam.totalMarks}</p>

                <hr />

                <h3>Important Instructions</h3>

                <ol>
                    <li>Read all questions carefully.</li>
                    <li>Do not refresh or close the examination window.</li>
                    <li>Do not switch tabs or applications. The exam is submitted automatically on the third tab switch.</li>
                    <li>Answer all questions before submitting.</li>
                    <li>Your exam will automatically end when the timer reaches zero.</li>
                    <li>Click Submit Exam after completing the examination.</li>
                </ol>

                <p><b>Are you ready to begin your examination?</b></p>

                <button onClick={() => navigate("/start-exam")}>
                    Start Exam
                </button>
            </div>
        </div>
    );
}

export default ExamInstructions;
