
import { useEffect, useState } from 'react';
import { getQuestions, saveQuizResult } from '../services/api';

function QuizAttempt({ quiz, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await getQuestions(quiz.id);
        setQuestions(data.questions || []);
      } catch (err) {
        setError('Unable to load questions');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [quiz.id]);

  const handleSubmit = async () => {
    let total = 0;

    questions.forEach((question) => {
  const selectedAnswer = answers[question.id]?.trim().toUpperCase();
  const correctAnswer = question.correct_answer?.trim().toUpperCase();

  if (selectedAnswer === correctAnswer) {
    total++;
  }
});
    setSaving(true);
    setError('');

    try {
      await saveQuizResult({
        user_id: 2,
        quiz_id: quiz.id,
        score: total,
      });

      setScore(total);
    } catch (err) {
      console.error('Quiz result save error:', err);
      setError('Failed to save quiz result. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading questions...</p>;

  if (error && questions.length === 0) {
    return <p>{error}</p>;
  }

  if (questions.length === 0) {
    return <p>No questions available for this quiz.</p>;
  }

  return (
    <section className="quiz-attempt">
      <button onClick={onBack}>Back to Quizzes</button>

      <h2>{quiz.title}</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {score === null ? (
        <>
          {questions.map((question, index) => (
            <div className="quiz-card" key={question.id}>
              <h3>
                {index + 1}. {question.question_text}
              </h3>

              {['a', 'b', 'c', 'd'].map((option) => (
                <label
                  key={option}
                  style={{ display: 'block', margin: '12px 0' }}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.toUpperCase()}
                    checked={
                      answers[question.id] === option.toUpperCase()
                    }
                    onChange={() =>
                      setAnswers({
                        ...answers,
                        [question.id]: option.toUpperCase(),
                      })
                    }
                  />
                  {' '}
                  {question[`option_${option}`]}
                </label>
              ))}
            </div>
          ))}

          <button
            onClick={handleSubmit}
            disabled={
              Object.keys(answers).length !== questions.length || saving
            }
          >
            {saving ? 'Saving Result...' : 'Submit Quiz'}
          </button>
        </>
      ) : (
        <div className="quiz-card">
          <h2>Quiz Completed!</h2>

          <h3>
            Your Score: {score} / {questions.length}
          </h3>

          <p>Quiz result saved successfully!</p>

          <button onClick={onBack}>Back to Quizzes</button>
        </div>
      )}
    </section>
  );
}

export default QuizAttempt;
