
function TeacherResults() {
    const exam = JSON.parse(localStorage.getItem("examData"));
    const result = JSON.parse(localStorage.getItem("examResult"));

    if (!exam || !result) {
        return (
            <div className="dashboard">
                <h1>ExamGuard</h1>
                <h2>Teacher Results</h2>
                <p>No student submissions available.</p>
            </div>
        );
    }

    let score = 0;
    let attempted = 0;

    exam.questions.forEach((q, i) => {
        const studentAnswer = result.answers[i];

        if (studentAnswer !== undefined && studentAnswer !== "") {
            attempted++;
        }

        if (q.type === "MCQ" && studentAnswer === q.answer) {
            score += Number(q.marks);
        }
    });

    const passed = score >= exam.passingMarks;

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Teacher Results Dashboard</h2>

            <div className="card">
                <h3>{exam.examName}</h3>
                <p>Subject: {exam.subject}</p>

                <hr />

                <h3>Student Submission</h3>
                <p>Submission Date: {result.submittedAt}</p>
                <p>Total Questions: {exam.questions.length}</p>
                <p>Attempted: {attempted}</p>
                <p>Unattempted: {exam.questions.length - attempted}</p>
                <p>Total Marks: {exam.totalMarks}</p>
                <p>Marks Obtained: {score}</p>
                <p>Tab Switches: {result.tabSwitches || 0}</p>

                <h3>{passed ? "Pass" : "Fail"}</h3>
            </div>
        </div>
    );
}

export default TeacherResults;

