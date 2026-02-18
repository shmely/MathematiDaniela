// Quiz utilities for scoring and feedback

export const getScoreFeedback = (score) => {
  if (score === 100) return "מעולה!!!"
  if (score >= 90) return "מצוין"
  if (score >= 80) return "טוב מאוד"
  if (score >= 70) return "טוב"
  if (score >= 61) return "מספיק"
  return "לא מספיק"
}

export const calculateScore = (correctCount, totalQuestions) => {
  return Math.round((correctCount / totalQuestions) * 100)
}

export const QUIZ_LENGTH = 20

