import { getScoreFeedback } from '../utils/quizUtils'
import { Trophy, RotateCcw, Home } from 'lucide-react'

function QuizSummary({ results, moduleName, onRestart, onBackToHome }) {
  const { score, correctCount, totalQuestions, results: questionResults } = results
  const feedback = getScoreFeedback(score)
  const mistakes = questionResults.filter(r => !r.isCorrect)

  const getScoreColor = () => {
    if (score === 100) return 'from-yellow-400 to-yellow-600'
    if (score >= 90) return 'from-green-400 to-green-600'
    if (score >= 70) return 'from-blue-400 to-blue-600'
    if (score >= 61) return 'from-orange-400 to-orange-600'
    return 'from-red-400 to-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <div className={`bg-gradient-to-r ${getScoreColor()} rounded-3xl shadow-2xl p-8 mb-6 text-white text-center`}>
          <Trophy size={64} className="mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4">{feedback}</h1>
          <div className="text-3xl mb-2">
            {correctCount} מתוך {totalQuestions} נכונים
          </div>
          <div className="text-4xl font-bold">
            {score}%
          </div>
        </div>

        {/* Mistakes Section */}
        {mistakes.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
            <h2 className="text-3xl font-bold text-red-600 mb-6 text-center">
              שגיאות ({mistakes.length})
            </h2>
            
            <div className="space-y-6">
              {mistakes.map((mistake, index) => (
                <div key={index} className="border-2 border-red-200 rounded-xl p-6 bg-red-50">
                  <div className="text-xl font-bold text-gray-800 mb-3">
                    שאלה {questionResults.indexOf(mistake) + 1}:
                  </div>
                  
                  {/* Question Display */}
                  {mistake.questionData && (
                    <div className="mb-4 p-4 bg-white rounded-lg border border-gray-300">
                      {typeof mistake.questionData === 'string' || typeof mistake.questionData === 'number'
                        ? mistake.questionData
                        : mistake.questionData}
                    </div>
                  )}
                  
                  {/* Answer Comparison */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-red-100 p-4 rounded-lg border-2 border-red-400">
                      <div className="text-sm text-gray-600 mb-1">התשובה שלך:</div>
                      <div className="text-xl font-bold text-red-700 break-words">
                        {typeof mistake.userAnswer === 'object' 
                          ? (mistake.userAnswer.finalAnswer !== undefined && mistake.userAnswer.finalAnswer !== null
                              ? mistake.userAnswer.finalAnswer 
                              : 'לא הושלם')
                          : (mistake.userAnswer || 'לא ענה')}
                      </div>
                    </div>
                    <div className="bg-green-100 p-4 rounded-lg border-2 border-green-400">
                      <div className="text-sm text-gray-600 mb-1">התשובה הנכונה:</div>
                      <div className="text-xl font-bold text-green-700 break-words">
                        {typeof mistake.correctAnswer === 'object'
                          ? (mistake.correctAnswer.finalAnswer !== undefined
                              ? mistake.correctAnswer.finalAnswer
                              : JSON.stringify(mistake.correctAnswer))
                          : mistake.correctAnswer}
                      </div>
                    </div>
                  </div>
                  
                  {/* Explanation */}
                  {mistake.explanation && (
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-300">
                      <div className="text-sm font-bold text-blue-800 mb-2">הסבר:</div>
                      <div className="text-blue-900">{mistake.explanation}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success Message if Perfect Score */}
        {mistakes.length === 0 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6 text-center">
            <div className="text-4xl mb-4">🎉</div>
            <div className="text-2xl font-bold text-green-600">
              כל התשובות נכונות! עבודה מצוינת!
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={onRestart}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
          >
            <RotateCcw size={24} />
            התחל מחדש
          </button>
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
          >
            <Home size={24} />
            חזרה לדף הבית
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuizSummary

