import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import QuizWrapper from '../components/QuizWrapper'

// Generate a random even/odd question
export const generateEvenOddQuestion = () => {
  const number = Math.floor(Math.random() * 100) + 1 // 1-100
  const isEven = number % 2 === 0
  return { number, isEven }
}

// Validate answer
export const validateEvenOddAnswer = (question, userAnswer) => {
  const { number, isEven } = question
  const userIsEven = userAnswer === 'even' || userAnswer === 'זוגי'
  const isCorrect = userIsEven === isEven
  
  return {
    isCorrect,
    correctAnswer: isEven ? 'זוגי' : 'אי-זוגי',
    explanation: isCorrect 
      ? `נכון! המספר ${number} הוא ${isEven ? 'זוגי' : 'אי-זוגי'} כי הספרה האחרונה היא ${number % 10}, וזוגי/אי-זוגי נקבע לפי הספרה האחרונה.`
      : `לא נכון. המספר ${number} הוא ${isEven ? 'זוגי' : 'אי-זוגי'} כי הספרה האחרונה היא ${number % 10}. ${isEven ? 'מספרים זוגיים' : 'מספרים אי-זוגיים'} מסתיימים ב-${isEven ? '0, 2, 4, 6, 8' : '1, 3, 5, 7, 9'}.`
  }
}

// Get question data for display
export const getEvenOddQuestionData = (question) => {
  return (
    <div className="text-3xl text-center font-bold">
      האם המספר <span className="text-purple-600">{question.number}</span> הוא זוגי או אי-זוגי?
    </div>
  )
}

function EvenOddContent({ 
  question, 
  quizMode = false,
  onNext,
  onFinish,
  isLastQuestion = false
}) {
  const navigate = useNavigate()
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

  useEffect(() => {
    setSelectedAnswer(null)
    setShowFeedback(false)
    setIsCorrect(null)
  }, [question])

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer)
    
    if (!quizMode) {
      const correct = (answer === 'even' && question.isEven) || (answer === 'odd' && !question.isEven)
      setIsCorrect(correct)
      setShowFeedback(true)
    }
  }

  const handleNext = () => {
    if (quizMode) {
      if (isLastQuestion) {
        onFinish(selectedAnswer)
      } else {
        onNext(selectedAnswer)
      }
    }
  }

  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl w-full">
          <h1 className="text-5xl font-bold mb-8 text-center text-purple-600">
            זוגי/אי-זוגי
          </h1>
          <div className="text-center text-gray-600 mb-8">
            <p className="text-xl">מודול זוגי/אי-זוגי - בפיתוח</p>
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

  const highlightDigit = question.number % 10

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-100 to-pink-100">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl w-full">
        <h1 className="text-5xl font-bold mb-8 text-center text-purple-600">
          זוגי/אי-זוגי
        </h1>

        {/* Question */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg">
          <p className="text-3xl text-center font-bold">
            האם המספר <span className="text-purple-600 text-4xl">{question.number}</span> הוא זוגי או אי-זוגי?
          </p>
          <p className="text-center text-gray-600 mt-4 text-lg">
            שים לב לספרה האחרונה: <span className="font-bold text-2xl text-blue-600">{highlightDigit}</span>
          </p>
        </div>

        {/* Answer Buttons */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => handleAnswer('even')}
            className={`py-8 px-12 rounded-2xl text-3xl font-bold shadow-lg transform transition-all duration-200 hover:scale-105 ${
              selectedAnswer === 'even'
                ? 'bg-green-500 text-white'
                : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
            }`}
          >
            זוגי
          </button>
          <button
            onClick={() => handleAnswer('odd')}
            className={`py-8 px-12 rounded-2xl text-3xl font-bold shadow-lg transform transition-all duration-200 hover:scale-105 ${
              selectedAnswer === 'odd'
                ? 'bg-green-500 text-white'
                : 'bg-pink-100 hover:bg-pink-200 text-pink-700'
            }`}
          >
            אי-זוגי
          </button>
        </div>

        {/* Feedback (only in practice mode) */}
        {!quizMode && showFeedback && (
          <div className={`p-6 rounded-lg text-center text-2xl font-bold mb-6 ${
            isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {isCorrect ? '🎉 נכון!' : '❌ לא נכון'}
          </div>
        )}

        {/* Next/Finish Button (quiz mode) */}
        {quizMode && selectedAnswer && (
          <div className="flex justify-center mb-6">
            <button
              onClick={handleNext}
              className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
            >
              {isLastQuestion ? 'סיים מבחן' : 'הבא'}
            </button>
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

function EvenOdd() {
  const [searchParams] = useSearchParams()
  const quizMode = searchParams.get('quiz') === 'true'

  if (quizMode) {
    return (
      <QuizWrapper
        generateQuestion={generateEvenOddQuestion}
        validateAnswer={validateEvenOddAnswer}
        getQuestionData={getEvenOddQuestionData}
      >
        {(props) => <EvenOddContent {...props} />}
      </QuizWrapper>
    )
  }

  return <EvenOddContent question={generateEvenOddQuestion()} />
}

export default EvenOdd
