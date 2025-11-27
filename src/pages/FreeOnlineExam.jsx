import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import './FreeOnlineExam.css'

const FreeOnlineExam = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [selectedExam, setSelectedExam] = useState(null)
  const [examStarted, setExamStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(3600) // 60 minutes in seconds
  const [answers, setAnswers] = useState({})
  const [showResult, setShowResult] = useState(false)

  const loginData = {
    username: '',
    password: ''
  }

  const exams = [
    { id: 1, name: 'Basic Computer Knowledge', duration: 60, questions: 50 },
    { id: 2, name: 'Web Development Fundamentals', duration: 90, questions: 75 },
    { id: 3, name: 'Digital Marketing Basics', duration: 60, questions: 50 },
    { id: 4, name: 'Programming Concepts', duration: 90, questions: 75 }
  ]

  const sampleQuestions = [
    { id: 1, question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Markup Language', 'HyperText Markdown Language', 'HyperText Makeup Language'], correct: 0 },
    { id: 2, question: 'Which programming language is used for web development?', options: ['Python', 'JavaScript', 'Java', 'C++'], correct: 1 },
    { id: 3, question: 'What is CSS used for?', options: ['Database management', 'Styling web pages', 'Server-side scripting', 'Image editing'], correct: 1 }
  ]

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoggedIn(true)
  }

  const startExam = (exam) => {
    setSelectedExam(exam)
    setExamStarted(true)
    setTimeLeft(exam.duration * 60)
    // Timer countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          submitExam()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    })
  }

  const submitExam = () => {
    let score = 0
    sampleQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        score++
      }
    })
    setShowResult(true)
    setExamStarted(false)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!isLoggedIn) {
    return (
      <>
        <Helmet>
          <title>Free Online Exam - CNC Infotech | Student Login</title>
          <meta name="description" content="Login to access free online exams at CNC Infotech. Take practice tests and improve your skills." />
        </Helmet>
        <div className="exam-page">
          <section className="exam-hero">
            <div className="container">
              <h1>Free Online Exam</h1>
              <p>Login to access your exams</p>
            </div>
          </section>

          <section className="exam-login section">
            <div className="container">
              <div className="login-box">
                <h2>Student Login</h2>
                <form onSubmit={handleLogin} className="login-form">
                  <div className="form-group">
                    <label>Username</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your username"
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Enter your password"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Login
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>
      </>
    )
  }

  if (showResult) {
    return (
      <div className="exam-page">
        <section className="exam-result section">
          <div className="container">
            <div className="result-box">
              <h2>Exam Result</h2>
              <div className="result-score">
                <span className="score-number">2/3</span>
                <span className="score-label">Correct Answers</span>
              </div>
              <p>Congratulations! You have completed the exam.</p>
              <button className="btn btn-primary" onClick={() => {
                setShowResult(false)
                setSelectedExam(null)
                setAnswers({})
              }}>
                Take Another Exam
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (examStarted) {
    return (
      <div className="exam-page">
        <section className="exam-taking section">
          <div className="container">
            <div className="exam-header">
              <h2>{selectedExam.name}</h2>
              <div className="exam-timer">
                Time Remaining: <span className="timer-value">{formatTime(timeLeft)}</span>
              </div>
            </div>
            <div className="exam-questions">
              {sampleQuestions.map((q) => (
                <div key={q.id} className="question-card">
                  <h3>Question {q.id}: {q.question}</h3>
                  <div className="options">
                    {q.options.map((option, idx) => (
                      <label key={idx} className="option-label">
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={idx}
                          checked={answers[q.id] === idx}
                          onChange={() => handleAnswer(q.id, idx)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button className="btn btn-primary submit-btn" onClick={submitExam}>
                Submit Exam
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Free Online Exam - CNC Infotech | Select Your Exam</title>
        <meta name="description" content="Select and take free online exams at CNC Infotech. Practice tests with timer-based questions and auto result generation." />
      </Helmet>
      <div className="exam-page">
        <section className="exam-hero">
          <div className="container">
            <h1>Free Online Exam</h1>
            <p>Select an exam to begin</p>
          </div>
        </section>

        <section className="exam-selection section">
          <div className="container">
            <div className="exams-grid">
              {exams.map((exam) => (
                <div key={exam.id} className="exam-card">
                  <h3>{exam.name}</h3>
                  <div className="exam-info">
                    <p>Duration: {exam.duration} minutes</p>
                    <p>Questions: {exam.questions}</p>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => startExam(exam)}
                  >
                    Start Exam
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default FreeOnlineExam
