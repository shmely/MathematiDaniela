import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import QuizWrapper from '../components/QuizWrapper'

// Generate a random addition/subtraction question
export const generateAdditionSubtractionQuestion = () => {
  const isAddition = Math.random() > 0.5
  let num1, num2, answer
  
  if (isAddition) {
    num1 = Math.floor(Math.random() * 50) + 1
    num2 = Math.floor(Math.random() * 50) + 1
    answer = num1 + num2
  } else {
    num1 = Math.floor(Math.random() * 50) + 20
    num2 = Math.floor(Math.random() * num1) + 1
    answer = num1 - num2
  }
  
  return { num1, num2, answer, isAddition }
}

// Validate answer
export const validateAdditionSubtractionAnswer = (question, userAnswer) => {
  const { num1, num2, answer, isAddition } = question
  const userAnswerNum = parseInt(userAnswer) || 0
  const isCorrect = userAnswerNum === answer
  
  return {
    isCorrect,
    correctAnswer: answer,
    explanation: isCorrect
      ? `נכון! ${num1} ${isAddition ? '+' : '-'} ${num2} = ${answer}`
      : `לא נכון. ${num1} ${isAddition ? '+' : '-'} ${num2} = ${answer}. ${isAddition ? 'חיבור' : 'חיסור'} נכון.`
  }
}

// Get question data for display
export const getAdditionSubtractionQuestionData = (question) => {
  return (
    <div className="text-3xl text-center font-bold">
      {question.num1} {question.isAddition ? '+' : '-'} {question.num2} = ?
    </div>
  )
}

function AdditionSubtractionContent({ 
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
            חיבור וחיסור
          </h1>
          <div className="text-center text-gray-600 mb-8">
            <p className="text-xl">מודול חיבור וחיסור - בפיתוח</p>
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
          חיבור וחיסור
        </h1>

        {/* Question */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg">
          <p className="text-4xl text-center font-bold">
            {question.num1} {question.isAddition ? '+' : '-'} {question.num2} = ?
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

function AdditionSubtraction() {
  const [searchParams] = useSearchParams()
  const quizMode = searchParams.get('quiz') === 'true'

  if (quizMode) {
    return (
      <QuizWrapper
        generateQuestion={generateAdditionSubtractionQuestion}
        validateAnswer={validateAdditionSubtractionAnswer}
        getQuestionData={getAdditionSubtractionQuestionData}
      >
        {(props) => <AdditionSubtractionContent {...props} />}
      </QuizWrapper>
    )
  }

  return <AdditionSubtractionContent question={generateAdditionSubtractionQuestion()} />
}

export default AdditionSubtraction
