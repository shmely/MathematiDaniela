import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, RotateCcw, CheckCircle2, ArrowLeft } from 'lucide-react'
import QuizWrapper from '../components/QuizWrapper'

// Generate a random multiplication problem
export const generateVerticalCalculationQuestion = () => {
  const multiplicand = Math.floor(Math.random() * 900) + 100 // 100-999
  const multiplier = Math.floor(Math.random() * 90) + 10 // 10-99
  return { multiplicand, multiplier }
}

// Validate answer for quiz
export const validateVerticalCalculationAnswer = (question, userAnswer) => {
  const { multiplicand, multiplier } = question
  const multiplicandDigits = multiplicand.toString().split('').map(Number)
  const multiplierDigits = multiplier.toString().split('').map(Number)
  const correctAnswer = multiplicand * multiplier

  // Calculate correct intermediate results
  const calculateIntermediateResults = () => {
    const results = []
    let carryRow = []
    
    for (let i = multiplierDigits.length - 1; i >= 0; i--) {
      const multDigit = multiplierDigits[i]
      let result = []
      let carry = 0
      const rowCarries = []
      
      for (let j = multiplicandDigits.length - 1; j >= 0; j--) {
        const multcDigit = multiplicandDigits[j]
        const product = multcDigit * multDigit + carry
        const units = product % 10
        carry = Math.floor(product / 10)
        result.unshift(units)
        rowCarries.unshift(carry)
      }
      
      if (carry > 0) {
        result.unshift(carry)
        rowCarries.unshift(0)
      }
      
      const position = multiplierDigits.length - 1 - i
      for (let z = 0; z < position; z++) {
        result.push(0)
      }
      
      results.push({ result, carries: rowCarries, position })
      
      if (i === multiplierDigits.length - 1) {
        carryRow = rowCarries
      }
    }
    
    results.reverse()
    
    const sumResult = results.reduce((acc, r) => {
      const num = parseInt(r.result.join(''))
      return acc + num
    }, 0)
    const sumDigits = sumResult.toString().split('').map(Number)
    
    return { results, sumDigits, carryRow }
  }

  const { results, sumDigits, carryRow } = calculateIntermediateResults()
  
  // Validate user answer
  let allCorrect = true
  const errors = []

  // Validate multiplier
  if (userAnswer.multiplier) {
    userAnswer.multiplier.forEach((digit, idx) => {
      if (parseInt(digit) !== multiplierDigits[idx]) {
        allCorrect = false
        errors.push(`ספרת המכפיל במיקום ${idx + 1} שגויה`)
      }
    })
  } else {
    allCorrect = false
    errors.push('לא מילא את המכפיל')
  }

  // Validate intermediate rows
  if (userAnswer.rows) {
    results.forEach((row, rowIdx) => {
      row.result.forEach((correctDigit, digitIdx) => {
        const userDigit = userAnswer.rows[rowIdx]?.[digitIdx]
        const expected = correctDigit
        
        if (rowIdx > 0 && digitIdx === row.result.length - 1 && expected === 0) {
          if (userDigit !== '0') {
            allCorrect = false
            errors.push(`שורה ${rowIdx + 1} - חסר אפס בסוף`)
          }
        } else if (!userDigit || parseInt(userDigit) !== expected) {
          allCorrect = false
          errors.push(`שורה ${rowIdx + 1}, ספרה ${digitIdx + 1} שגויה`)
        }
      })
    })
  } else {
    allCorrect = false
    errors.push('לא מילא את שורות הביניים')
  }

  // Validate carry row
  if (userAnswer.carries) {
    carryRow.forEach((correctCarry, idx) => {
      if (correctCarry > 0) {
        const userCarry = userAnswer.carries[idx]
        if (!userCarry || parseInt(userCarry) !== correctCarry) {
          allCorrect = false
          errors.push(`חסרה העברה במיקום ${idx + 1}`)
        }
      }
    })
  }

  // Validate sum
  if (userAnswer.sum) {
    sumDigits.forEach((correctDigit, idx) => {
      const userDigit = userAnswer.sum[idx]
      if (!userDigit || parseInt(userDigit) !== correctDigit) {
        allCorrect = false
        errors.push(`ספרת הסכום במיקום ${idx + 1} שגויה`)
      }
    })
  } else {
    allCorrect = false
    errors.push('לא מילא את הסכום')
  }

  return {
    isCorrect: allCorrect,
    correctAnswer: correctAnswer, // Return the final answer as a number
    explanation: allCorrect 
      ? 'כל התשובות נכונות! עבודה מצוינת!' 
      : `שגיאות: ${errors.join(', ')}. התשובה הנכונה היא ${correctAnswer}.`
  }
}

// Get question data for display
export const getVerticalCalculationQuestionData = (question) => {
  return (
    <div className="text-2xl text-center">
      <span className="font-bold text-purple-600">{question.multiplicand}</span>
      {' × '}
      <span className="font-bold text-purple-600">{question.multiplier}</span>
      {' = ?'}
    </div>
  )
}

function VerticalCalculationContent({ 
  question, 
  quizMode = false, 
  showFeedback = true,
  onNext,
  onFinish,
  isLastQuestion = false
}) {
  const navigate = useNavigate()
  
  // Use provided question or generate new one
  const [problem, setProblem] = useState(question || generateVerticalCalculationQuestion())
  const [userInputs, setUserInputs] = useState({})
  const [validation, setValidation] = useState({})
  const [showResults, setShowResults] = useState(false)

  // Update problem when question prop changes (quiz mode)
  useEffect(() => {
    if (question) {
      setProblem(question)
    }
  }, [question])

  const { multiplicand, multiplier } = problem
  const multiplicandDigits = multiplicand.toString().split('').map(Number)
  const multiplierDigits = multiplier.toString().split('').map(Number)
  const correctAnswer = multiplicand * multiplier

  // Calculate intermediate results
  const calculateIntermediateResults = () => {
    const results = []
    let carryRow = []
    
    for (let i = multiplierDigits.length - 1; i >= 0; i--) {
      const multDigit = multiplierDigits[i]
      let result = []
      let carry = 0
      const rowCarries = []
      
      for (let j = multiplicandDigits.length - 1; j >= 0; j--) {
        const multcDigit = multiplicandDigits[j]
        const product = multcDigit * multDigit + carry
        const units = product % 10
        carry = Math.floor(product / 10)
        result.unshift(units)
        rowCarries.unshift(carry)
      }
      
      if (carry > 0) {
        result.unshift(carry)
        rowCarries.unshift(0)
      }
      
      const position = multiplierDigits.length - 1 - i
      for (let z = 0; z < position; z++) {
        result.push(0)
      }
      
      results.push({ result, carries: rowCarries, position })
      
      if (i === multiplierDigits.length - 1) {
        carryRow = rowCarries
      }
    }
    
    results.reverse()
    
    const sumResult = results.reduce((acc, r) => {
      const num = parseInt(r.result.join(''))
      return acc + num
    }, 0)
    const sumDigits = sumResult.toString().split('').map(Number)
    
    return { results, sumDigits, carryRow }
  }

  const { results, sumDigits, carryRow } = calculateIntermediateResults()
  const maxWidth = Math.max(
    multiplicandDigits.length,
    ...results.map(r => r.result.length),
    sumDigits.length
  )

  // Initialize user inputs
  useEffect(() => {
    const inputs = {}
    
    carryRow.forEach((_, idx) => {
      inputs[`carry-${idx}`] = ''
    })
    
    multiplierDigits.forEach((_, idx) => {
      inputs[`multiplier-${idx}`] = ''
    })
    
    results.forEach((row, rowIdx) => {
      row.result.forEach((_, digitIdx) => {
        inputs[`row-${rowIdx}-${digitIdx}`] = ''
      })
    })
    
    sumDigits.forEach((_, idx) => {
      inputs[`sum-${idx}`] = ''
    })
    
    setUserInputs(inputs)
    setValidation({})
    setShowResults(false)
  }, [problem])

  const handleInputChange = (key, value) => {
    if (value === '' || (/^\d$/.test(value))) {
      setUserInputs(prev => ({
        ...prev,
        [key]: value
      }))
      
      if (showFeedback) {
        setValidation(prev => {
          const newVal = { ...prev }
          delete newVal[key]
          return newVal
        })
      }
    }
  }

  const collectUserAnswer = () => {
    // Extract the final answer from the sum row
    const sumString = sumDigits.map((_, idx) => userInputs[`sum-${idx}`] || '').join('')
    const finalAnswer = sumString ? parseInt(sumString) : null
    
    // Return both the detailed answer and the final answer
    return {
      multiplier: multiplierDigits.map((_, idx) => userInputs[`multiplier-${idx}`] || ''),
      rows: results.map((row, rowIdx) => 
        row.result.map((_, digitIdx) => userInputs[`row-${rowIdx}-${digitIdx}`] || '')
      ),
      carries: carryRow.map((_, idx) => userInputs[`carry-${idx}`] || ''),
      sum: sumDigits.map((_, idx) => userInputs[`sum-${idx}`] || ''),
      finalAnswer: finalAnswer
    }
  }

  const validateAll = () => {
    if (quizMode) {
      const userAnswer = collectUserAnswer()
      if (isLastQuestion) {
        onFinish(userAnswer)
      } else {
        onNext(userAnswer)
      }
      return
    }

    // Regular mode validation
    const newValidation = {}
    let allCorrect = true

    multiplierDigits.forEach((correctDigit, idx) => {
      const key = `multiplier-${idx}`
      const userValue = userInputs[key]
      if (userValue === '' || parseInt(userValue) !== correctDigit) {
        newValidation[key] = false
        allCorrect = false
      }
    })

    results.forEach((row, rowIdx) => {
      row.result.forEach((correctDigit, digitIdx) => {
        const key = `row-${rowIdx}-${digitIdx}`
        const userValue = userInputs[key]
        const expected = correctDigit
        
        if (rowIdx > 0 && digitIdx === row.result.length - 1 && expected === 0) {
          if (userValue !== '0') {
            newValidation[key] = false
            allCorrect = false
          }
        } else if (userValue === '' || parseInt(userValue) !== expected) {
          newValidation[key] = false
          allCorrect = false
        }
      })
    })

    carryRow.forEach((correctCarry, idx) => {
      const key = `carry-${idx}`
      const userValue = userInputs[key]
      if (correctCarry > 0 && (userValue === '' || parseInt(userValue) !== correctCarry)) {
        newValidation[key] = false
        allCorrect = false
      }
    })

    sumDigits.forEach((correctDigit, idx) => {
      const key = `sum-${idx}`
      const userValue = userInputs[key]
      if (userValue === '' || parseInt(userValue) !== correctDigit) {
        newValidation[key] = false
        allCorrect = false
      }
    })

    setValidation(newValidation)
    setShowResults(true)
    return allCorrect
  }

  const handleNewProblem = () => {
    setProblem(generateVerticalCalculationQuestion())
  }

  const getInputClassName = (key) => {
    const baseClass = "w-12 h-12 text-center text-2xl font-bold border-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
    const hasError = showFeedback && validation[key] === false
    const isCarry = key.startsWith('carry-')
    
    if (isCarry) {
      return `${baseClass} w-10 h-10 text-lg border-blue-300 ${hasError ? 'bg-red-100 border-red-500' : 'bg-blue-50'}`
    }
    
    if (hasError) {
      return `${baseClass} bg-red-100 border-red-500`
    }
    
    return `${baseClass} bg-white border-gray-300 hover:border-purple-400`
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-100 to-pink-100">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-5xl w-full">
        {!quizMode && (
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-purple-600">חישוב במאונך</h1>
            <button
              onClick={handleNewProblem}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              <RotateCcw size={20} />
              בעיה חדשה
            </button>
          </div>
        )}

        {/* Problem Display */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xl text-center">
            <span className="font-bold text-purple-600">{multiplicand}</span>
            {' × '}
            <span className="font-bold text-purple-600">{multiplier}</span>
            {' = ?'}
          </p>
        </div>

        {/* Grid System */}
        <div className="overflow-x-auto mb-6 bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
          <div className="inline-block min-w-full">
            
            {/* Carry Row */}
            <div className="flex justify-end gap-1 mb-1">
              {Array(multiplicandDigits.length - carryRow.length).fill(null).map((_, spacerIdx) => (
                <div key={`carry-spacer-${spacerIdx}`} className="w-12"></div>
              ))}
              {carryRow.map((carry, idx) => (
                <div key={`carry-${idx}`} className="flex flex-col items-center">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={userInputs[`carry-${idx}`] || ''}
                    onChange={(e) => handleInputChange(`carry-${idx}`, e.target.value)}
                    className={getInputClassName(`carry-${idx}`)}
                    placeholder={carry > 0 ? carry.toString() : ''}
                  />
                </div>
              ))}
            </div>

            {/* Multiplicand Row */}
            <div className="flex justify-end gap-1 mb-2">
              {multiplicandDigits.map((digit, idx) => (
                <div key={`multc-${idx}`} className="w-12 h-12 flex items-center justify-center text-2xl font-bold bg-white border-2 border-gray-400 rounded shadow-sm">
                  {digit}
                </div>
              ))}
            </div>

            {/* Multiplier Row */}
            <div className="flex justify-end gap-1 mb-4">
              <div className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-gray-700">×</div>
              {multiplierDigits.map((digit, idx) => (
                <input
                  key={`multiplier-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={userInputs[`multiplier-${idx}`] || ''}
                  onChange={(e) => handleInputChange(`multiplier-${idx}`, e.target.value)}
                  className={getInputClassName(`multiplier-${idx}`)}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="border-t-2 border-gray-400 my-3"></div>

            {/* Intermediate Result Rows */}
            {results.map((row, rowIdx) => {
              const paddingNeeded = maxWidth - row.result.length
              return (
                <div key={`result-row-${rowIdx}`} className="flex justify-end gap-1 mb-2">
                  {rowIdx > 0 && (
                    <div className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-green-600">+</div>
                  )}
                  {Array(paddingNeeded).fill(null).map((_, spacerIdx) => (
                    <div key={`spacer-${spacerIdx}`} className="w-12"></div>
                  ))}
                  {row.result.map((_, digitIdx) => (
                    <input
                      key={`row-${rowIdx}-${digitIdx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={userInputs[`row-${rowIdx}-${digitIdx}`] || ''}
                      onChange={(e) => handleInputChange(`row-${rowIdx}-${digitIdx}`, e.target.value)}
                      className={getInputClassName(`row-${rowIdx}-${digitIdx}`)}
                    />
                  ))}
                </div>
              )
            })}

            {/* Divider */}
            <div className="border-t-2 border-gray-400 my-3"></div>

            {/* Sum Row */}
            <div className="flex justify-end gap-1">
              <div className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-purple-600">=</div>
              {Array(maxWidth - sumDigits.length).fill(null).map((_, spacerIdx) => (
                <div key={`sum-spacer-${spacerIdx}`} className="w-12"></div>
              ))}
              {sumDigits.map((_, idx) => (
                <input
                  key={`sum-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={userInputs[`sum-${idx}`] || ''}
                  onChange={(e) => handleInputChange(`sum-${idx}`, e.target.value)}
                  className={getInputClassName(`sum-${idx}`)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mb-6">
          {quizMode ? (
            isLastQuestion ? (
              <button
                onClick={validateAll}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
              >
                <CheckCircle2 size={24} />
                סיים מבחן
              </button>
            ) : (
              <button
                onClick={validateAll}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
              >
                <ArrowLeft size={24} />
                הבא
              </button>
            )
          ) : (
            <button
              onClick={validateAll}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
            >
              <CheckCircle2 size={24} />
              בדוק תשובה
            </button>
          )}
        </div>

        {/* Results Message (only in regular mode) */}
        {!quizMode && showResults && (
          <div className={`p-4 rounded-lg text-center text-xl font-bold ${
            Object.keys(validation).length === 0 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {Object.keys(validation).length === 0 
              ? '🎉 מעולה! כל התשובות נכונות!' 
              : `❌ יש שגיאות. אנא בדוק את התשובות המסומנות באדום.`}
          </div>
        )}

        {/* Navigation (only in regular mode) */}
        {!quizMode && (
          <div className="mt-8 flex justify-center">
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

function VerticalCalculation() {
  const [searchParams] = useSearchParams()
  const quizMode = searchParams.get('quiz') === 'true'

  if (quizMode) {
    return (
      <QuizWrapper
        generateQuestion={generateVerticalCalculationQuestion}
        validateAnswer={validateVerticalCalculationAnswer}
        getQuestionData={getVerticalCalculationQuestionData}
      >
        {(props) => <VerticalCalculationContent {...props} />}
      </QuizWrapper>
    )
  }

  return <VerticalCalculationContent />
}

export default VerticalCalculation
