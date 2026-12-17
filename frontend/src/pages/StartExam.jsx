
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StartExam() {
    const navigate = useNavigate();

    const [exam] = useState(() => JSON.parse(localStorage.getItem("examData")));

    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(
        exam ? exam.duration * 60 : 0
    );
    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [tabSwitches, setTabSwitches] = useState(0);
    const MAX_SWITCHES = 3;

    function submitExam() {
        const result = {
            examName: exam.examName,
            answers,
            tabSwitches,
            submittedAt: new Date().toISOString()
        };

        localStorage.setItem("examResult", JSON.stringify(result));

        alert("Exam submitted successfully!");
        navigate("/result");
    }

    useEffect(() => {
        if (!exam || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [exam, timeLeft]);

    useEffect(() => {
        if (exam && timeLeft === 0) {
            submitExam();
        }
    }, [timeLeft]);

    // Count each time the student leaves the exam tab
    useEffect(() => {
        function handleVisibility() {
            if (document.hidden) {
                setTabSwitches(count => count + 1);
            }
        }

        document.addEventListener("visibilitychange", handleVisibility);
        return () => document.removeEventListener("visibilitychange", handleVisibility);
    }, []);

    // Submit automatically when the limit is reached
    useEffect(() => {
        if (exam && tabSwitches >= MAX_SWITCHES) {
            submitExam();
        }
    }, [tabSwitches]);

    if (!exam) {
        return <div className="dashboard">No exam available.</div>;
    }

    const q = exam.questions[currentQuestion];

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>{exam.examName}</h2>

            <h3>
                Time Left: {minutes}:{String(seconds).padStart(2, "0")}
            </h3>

            {tabSwitches > 0 && (
                <p role="alert" style={{ color: "#c62828", fontWeight: "bold" }}>
                    Warning {tabSwitches} of {MAX_SWITCHES}: you left the exam tab.
                    The exam is submitted automatically at {MAX_SWITCHES}.
                </p>
            )}

            <div className="card">
                <h3>
                    Question {currentQuestion + 1} of {exam.questions.length}
                </h3>

                <p>{q.question}</p>

                {q.type === "MCQ" && q.options.map((option, i) => (
                    <label key={i}>
                        <input
                            type="radio"
                            name={"question" + currentQuestion}
                            checked={answers[currentQuestion] === String.fromCharCode(65 + i)}
                            onChange={() => setAnswers({
                                ...answers,
                                [currentQuestion]: String.fromCharCode(65 + i)
                            })}
                        />
                        {String.fromCharCode(65 + i)}. {option}
                    </label>
                ))}

                {q.type === "Descriptive" && (
                    <textarea
                        placeholder="Enter your answer"
                        value={answers[currentQuestion] || ""}
                        onChange={e => setAnswers({
                            ...answers,
                            [currentQuestion]: e.target.value
                        })}
                    />
                )}

                <br />

                <button
                    disabled={currentQuestion === 0}
                    onClick={() => setCurrentQuestion(currentQuestion - 1)}
                >
                    Previous
                </button>

                <button
                    disabled={currentQuestion === exam.questions.length - 1}
                    onClick={() => setCurrentQuestion(currentQuestion + 1)}
                >
                    Next
                </button>


                <button onClick={submitExam}>
                    Submit Exam
                </button>
            </div>
        </div>
    );
}

export default StartExam;
