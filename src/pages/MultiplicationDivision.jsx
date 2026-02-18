import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import QuizWrapper from '../components/QuizWrapper'

// Generate a random multiplication/division question
export const generateMultiplicationDivisionQuestion = () => {
  const isMultiplication = Math.random() > 0.5
  let num1, num2, answer
  
  if (isMultiplication) {
    num1 = Math.floor(Math.random() * 10) + 1
    num2 = Math.floor(Math.random() * 10) + 1
    answer = num1 * num2
  } else {
    num2 = Math.floor(Math.random() * 10) + 1
    answer = Math.floor(Math.random() * 10) + 1
    num1 = num2 * answer
  }
  
  return { num1, num2, answer, isMultiplication }
}

// Validate answer
export const validateMultiplicationDivisionAnswer = (question, userAnswer) => {
  const { num1, num2, answer, isMultiplication } = question
  const userAnswerNum = parseInt(userAnswer) || 0
  const isCorrect = userAnswerNum === answer
  
  return {
    isCorrect,
    correctAnswer: answer,
    explanation: isCorrect
      ? `נכון! ${num1} ${isMultiplication ? '×' : '÷'} ${num2} = ${answer}`
      : `לא נכון. ${num1} ${isMultiplication ? '×' : '÷'} ${num2} = ${answer}. ${isMultiplication ? 'כפל' : 'חילוק'} נכון.`
  }
}

// Get question data for display
export const getMultiplicationDivisionQuestionData = (question) => {
  return (
    <div className="text-3xl text-center font-bold">
      {question.num1} {question.isMultiplication ? '×' : '÷'} {question.num2} = ?
    </div>
  )
}

function MultiplicationDivisionContent({ 
  question, 
  quizMode = false,
  onNext,
  onFinish,
  isLastQuestion = false
}) {
  const navigate = useNavigate()
  const [userAnswer, setUserAnswer] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

  useEffect(() => {
    setUserAnswer('')
    setShowFeedback(false)
    setIsCorrect(null)
  }, [question])

  const handleSubmit = () => {
    if (!userAnswer) return
    
    if (!quizMode) {
      const correct = parseInt(userAnswer) === question.answer
      setIsCorrect(correct)
      setShowFeedback(true)
    } else {
      if (isLastQuestion) {
        onFinish(userAnswer)
      } else {
        onNext(userAnswer)
      }
    }
  }

  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl w-full">
          <h1 className="text-5xl font-bold mb-8 text-center text-purple-600">
            כפל וחילוק
          </h1>
          <div className="text-center text-gray-600 mb-8">
            <p className="text-xl">מודול כפל וחילוק - בפיתוח</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 mx-auto"
          >
            <ArrowRight className="rotate-180" />
            חזרה לדף הבית
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-100 to-pink-100">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl w-full">
        <h1 className="text-5xl font-bold mb-8 text-center text-purple-600">
          כפל וחילוק
        </h1>

        {/* Question */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg">
          <p className="text-4xl text-center font-bold">
            {question.num1} {question.isMultiplication ? '×' : '÷'} {question.num2} = ?
          </p>
        </div>

        {/* Answer Input */}
        <div className="mb-8">
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            className="w-full text-4xl text-center font-bold py-6 px-4 border-4 border-purple-500 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300"
            placeholder="הכנס תשובה"
            autoFocus
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handleSubmit}
            disabled={!userAnswer}
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
          >
            {quizMode ? (isLastQuestion ? 'סיים מבחן' : 'הבא') : 'בדוק תשובה'}
          </button>
        </div>

        {/* Feedback (only in practice mode) */}
        {!quizMode && showFeedback && (
          <div className={`p-6 rounded-lg text-center text-2xl font-bold mb-6 ${
            isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {isCorrect ? '🎉 נכון!' : `❌ לא נכון. התשובה הנכונה היא ${question.answer}`}
          </div>
        )}

        {/* Navigation (only in practice mode) */}
        {!quizMode && (
          <div className="flex justify-center">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
            >
              <ArrowRight className="rotate-180" />
              חזרה לדף הבית
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function MultiplicationDivision() {
  const [searchParams] = useSearchParams()
  const quizMode = searchParams.get('quiz') === 'true'

  if (quizMode) {
    return (
      <QuizWrapper
        generateQuestion={generateMultiplicationDivisionQuestion}
        validateAnswer={validateMultiplicationDivisionAnswer}
        getQuestionData={getMultiplicationDivisionQuestionData}
      >
        {(props) => <MultiplicationDivisionContent {...props} />}
      </QuizWrapper>
    )
  }

  return <MultiplicationDivisionContent question={generateMultiplicationDivisionQuestion()} />
}

export default MultiplicationDivision
