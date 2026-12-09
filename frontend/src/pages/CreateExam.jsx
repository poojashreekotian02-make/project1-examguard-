
import { useState } from "react";
import * as XLSX from "xlsx";

function CreateExam() {
    const [examName, setExamName] = useState("");
    const [subject, setSubject] = useState("");
    const [examDate, setExamDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [duration, setDuration] = useState(60);
    const [totalMarks, setTotalMarks] = useState(100);
    const [passingMarks, setPassingMarks] = useState(35);

    const [type, setType] = useState("MCQ");
    const [questions, setQuestions] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [question, setQuestion] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [answer, setAnswer] = useState("");
    const [marks, setMarks] = useState(1);

    function addQuestion() {
        if (!question.trim()) {
            alert("Enter a question");
            return;
        }

        if (type === "MCQ" &&
            (options.some(o => !o.trim()) || !answer)) {
            alert("Complete all options and select the answer");
            return;
        }

        const newQuestion = {
            type,
            question,
            options,
            answer,
            marks
        };

        if (editIndex !== null) {
            const updated = [...questions];
            updated[editIndex] = newQuestion;
            setQuestions(updated);
            setEditIndex(null);
        } else {
            setQuestions([...questions, newQuestion]);
        }

        setQuestion("");
        setOptions(["", "", "", ""]);
        setAnswer("");
        setMarks(1);
        setType("MCQ");
    }

    function editQuestion(index) {
        const q = questions[index];

        setType(q.type);
        setQuestion(q.question);
        setOptions(q.options);
        setAnswer(q.answer);
        setMarks(q.marks);
        setEditIndex(index);
    }

    function deleteQuestion(index) {
        setQuestions(questions.filter((_, i) => i !== index));

        if (editIndex === index) {
            setEditIndex(null);
            setQuestion("");
            setOptions(["", "", "", ""]);
            setAnswer("");
            setMarks(1);
            setType("MCQ");
        } else if (editIndex !== null && editIndex > index) {
            setEditIndex(editIndex - 1);
        }
    }

    function uploadExcel(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            const workbook = XLSX.read(event.target.result, {
                type: "array"
            });

            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const data = XLSX.utils.sheet_to_json(sheet);

            const imported = data.map(row => ({
                type: row.Type || "MCQ",
                question: row.Question,
                options: [
                    row.OptionA || "",
                    row.OptionB || "",
                    row.OptionC || "",
                    row.OptionD || ""
                ],
                answer: row.Answer || "",
                marks: Number(row.Marks) || 1
            })).filter(q => q.question);

            setQuestions(prev => [...prev, ...imported]);
            alert(imported.length + " questions imported");
        };

        reader.readAsArrayBuffer(file);
        e.target.value = "";
    }

    function saveExam() {
        if (!examName.trim() || !subject.trim() ||
            !examDate || !startTime) {
            alert("Please complete all exam details");
            return;
        }

        if (passingMarks > totalMarks || totalMarks <= 0 ||
            duration <= 0) {
            alert("Please check marks and duration");
            return;
        }

        if (questions.length === 0) {
            alert("Please add at least one question");
            return;
        }

        const exam = {
            examName,
            subject,
            examDate,
            startTime,
            duration,
            totalMarks,
            passingMarks,
            questions
        };

        localStorage.setItem("examData", JSON.stringify(exam));
        alert("Exam saved successfully!");
    }

    return (
        <div className="dashboard">
            <h1>ExamGuard</h1>
            <h2>Create Examination</h2>

            <div className="card">
                <h3>Exam Details</h3>

                <input
                    type="text"
                    placeholder="Exam Name"
                    value={examName}
                    onChange={e => setExamName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                />

                <label>Exam Date</label>
                <input
                    type="date"
                    value={examDate}
                    onChange={e => setExamDate(e.target.value)}
                />

                <label>Start Time</label>
                <input
                    type="time"
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                />

                <label>Duration (Minutes)</label>
                <input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={e => setDuration(Number(e.target.value))}
                />

                <label>Total Marks</label>
                <input
                    type="number"
                    min="1"
                    value={totalMarks}
                    onChange={e => setTotalMarks(Number(e.target.value))}
                />

                <label>Passing Marks</label>
                <input
                    type="number"
                    min="0"
                    value={passingMarks}
                    onChange={e => setPassingMarks(Number(e.target.value))}
                />

                <button onClick={saveExam}>Save Exam</button>
            </div>

            <div className="card">
                <h3>Add Questions Manually</h3>

                <select value={type}
                    onChange={e => setType(e.target.value)}>
                    <option value="MCQ">MCQ</option>
                    <option value="Descriptive">Descriptive</option>
                </select>

                <textarea
                    placeholder="Enter your question"
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                />

                {type === "MCQ" && options.map((option, i) => (
                    <input
                        key={i}
                        placeholder={"Option " + (i + 1)}
                        value={option}
                        onChange={e => {
                            const updated = [...options];
                            updated[i] = e.target.value;
                            setOptions(updated);
                        }}
                    />
                ))}

                {type === "MCQ" && (
                    <select value={answer}
                        onChange={e => setAnswer(e.target.value)}>
                        <option value="">Select correct answer</option>
                        {options.map((o, i) => (
                            <option key={i} value={String.fromCharCode(65 + i)}>
                                {String.fromCharCode(65 + i)}
                            </option>
                        ))}
                    </select>
                )}

                <input
                    type="number"
                    min="1"
                    value={marks}
                    onChange={e => setMarks(Number(e.target.value))}
                />

                <button onClick={addQuestion}>
                    {editIndex !== null ? "Update Question" : "Add Question"}
                </button>
            </div>

            <div className="card">
                <h3>Upload Excel Questions</h3>
                <p>Upload an Excel file containing your questions.</p>

                <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={uploadExcel}
                />
            </div>

            <div className="card">
                <h3>Question Preview ({questions.length})</h3>

                {questions.map((q, i) => (
                    <div key={i}>
                        <p><b>{i + 1}. {q.question}</b></p>
                        <p>Type: {q.type} | Marks: {q.marks}</p>

                        <button onClick={() => editQuestion(i)}>Edit</button>
                        <button onClick={() => deleteQuestion(i)}>Delete</button>

                        {q.type === "MCQ" && q.options.map((o, j) => (
                            <p key={j}>
                                {String.fromCharCode(65 + j)}. {o}
                            </p>
                        ))}

                        <hr />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CreateExam;
