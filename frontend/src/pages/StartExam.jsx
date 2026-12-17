import { useEffect, useRef, useState } from "react";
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

    // Refs always hold the latest values, so an automatic submit
    // never uses old answers or a wrong switch count.
    const answersRef = useRef(answers);
    const switchesRef = useRef(0);
    const submittedRef = useRef(false);
    const lastEventRef = useRef(0);

    useEffect(() => {
        answersRef.current = answers;
    }, [answers]);

    function submitExam() {
        if (submittedRef.current) return; // submit only once
        submittedRef.current = true;

        const result = {
            examName: exam.examName,
            answers: answersRef.current,
            tabSwitches: switchesRef.current,
            submittedAt: new Date().toISOString()
        };

        localStorage.setItem("examResult", JSON.stringify(result));

        alert("Exam submitted successfully!");
        navigate("/result");
    }

    // Countdown timer: one interval, submits when time is over
    useEffect(() => {
        if (!exam) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [exam]);

    useEffect(() => {
        if (exam && timeLeft === 0) {
            submitExam();
        }
    }, [timeLeft]);

    // Count each time the student leaves the exam (other tab OR other window)
    useEffect(() => {
        function recordSwitch() {
            const now = Date.now();
            // one switch can fire two events, so ignore the second one
            if (now - lastEventRef.current < 1000) return;
            lastEventRef.current = now;

            switchesRef.current += 1;
            setTabSwitches(switchesRef.current);

            if (switchesRef.current >= MAX_SWITCHES) {
                submitExam();
            }
        }

        function handleVisibility() {
            if (document.hidden) recordSwitch();
        }

        document.addEventListener("visibilitychange", handleVisibility);
        window.addEventListener("blur", recordSwitch);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibility);
            window.removeEventListener("blur", recordSwitch);
        };
    }, []);

    // Block copy, cut, paste and right-click during the exam
    useEffect(() => {
        function block(e) {
            e.preventDefault();
        }

        const events = ["copy", "cut", "paste", "contextmenu"];
        events.forEach(name => document.addEventListener(name, block));

        return () => {
            events.forEach(name => document.removeEventListener(name, block));
        };
    }, []);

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
