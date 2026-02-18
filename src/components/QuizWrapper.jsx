import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import QuizSummary from './QuizSummary'

function QuizWrapper({ children, generateQuestion, validateAnswer, getQuestionData }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const moduleName = searchParams.get('module') || 'vertical-calculation'
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [showSummary, setShowSummary] = useState(false)
  const [quizResults, setQuizResults] = useState(null)

  // Generate 20 questions on mount
  useEffect(() => {
    const generatedQuestions = []
    for (let i = 0; i < 20; i++) {
      generatedQuestions.push(generateQuestion())
    }
    setQuestions(generatedQuestions)
    setAnswers(new Array(20).fill(null))
  }, [generateQuestion])

  const handleNextQuestion = (userAnswer) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = userAnswer
    setAnswers(newAnswers)

    if (currentQuestionIndex < 19) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handleFinish = () => {
    // Validate all answers
    const results = questions.map((question, index) => {
      const userAnswer = answers[index]
      const validation = validateAnswer(question, userAnswer)
      return {
        question,
        userAnswer,
        isCorrect: validation.isCorrect,
        correctAnswer: validation.correctAnswer,
        explanation: validation.explanation || '',
        questionData: getQuestionData ? getQuestionData(question) : null
      }
    })

    const correctCount = results.filter(r => r.isCorrect).length
    const score = Math.round((correctCount / 20) * 100)

    setQuizResults({
      results,
      score,
      correctCount,
      totalQuestions: 20
    })
    setShowSummary(true)
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setShowSummary(false)
    setQuizResults(null)
    const generatedQuestions = []
    for (let i = 0; i < 20; i++) {
      generatedQuestions.push(generateQuestion())
    }
    setQuestions(generatedQuestions)
    setAnswers(new Array(20).fill(null))
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  if (showSummary && quizResults) {
    return (
      <QuizSummary
        results={quizResults}
        moduleName={moduleName}
        onRestart={handleRestart}
        onBackToHome={handleBackToHome}
      />
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">טוען...</div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === 19

  return (
    <div className="min-h-screen">
      {/* Question Counter */}
      <div className="bg-purple-600 text-white py-4 px-6 shadow-lg">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h2 className="text-2xl font-bold">שאלה {currentQuestionIndex + 1} מתוך 20</h2>
          <div className="text-lg">
            {currentQuestionIndex + 1} / 20
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-gray-200">
        <div 
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${((currentQuestionIndex + 1) / 20) * 100}%` }}
        />
      </div>

      {/* Render the module component with quiz props */}
      {children({
        question: currentQuestion,
        questionIndex: currentQuestionIndex,
        onNext: handleNextQuestion,
        onFinish: handleFinish,
        isLastQuestion,
        quizMode: true,
        showFeedback: false // No feedback during quiz
      })}
    </div>
  )
}

export default QuizWrapper

