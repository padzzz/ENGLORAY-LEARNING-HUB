
import { useEffect, useState } from 'react';
import { getQuizzes } from '../services/api';

function Quizzes({ onStartQuiz }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const data = await getQuizzes();
        setQuizzes(data.quizzes || []);
      } catch (err) {
        setError('Unable to load quizzes');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  if (loading) return <p>Loading quizzes...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="quizzes-section" id="quizzes">
      <div className="section-heading">
        <p>TEST YOUR KNOWLEDGE</p>
        <h2>Interactive Quizzes</h2>
      </div>

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <div className="quiz-card" key={quiz.id}>
            <div className="quiz-icon">📝</div>
            <h3>{quiz.title}</h3>
            <p>{quiz.description}</p>

            <button onClick={() => onStartQuiz(quiz)}>
              Start Quiz
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Quizzes;
