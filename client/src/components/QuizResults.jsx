
import { useEffect, useState } from "react";
import { getQuizResults } from "../services/api";
import "./QuizResults.css";

function QuizResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await getQuizResults();
        setResults(data.results || []);
      } catch (err) {
        setError("Failed to load quiz results");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const totalAttempts = results.length;

  const averageScore =
    totalAttempts > 0
      ? (
          results.reduce((total, item) => total + Number(item.score || 0), 0) /
          totalAttempts
        ).toFixed(1)
      : 0;

  const highestScore =
    totalAttempts > 0
      ? Math.max(...results.map((item) => Number(item.score || 0)))
      : 0;

  return (
    <section className="quiz-results-section">
      <div className="quiz-results-container">
        <h2>Quiz Performance Dashboard</h2>
        <p className="quiz-results-subtitle">
          Track your quiz performance and learning progress.
        </p>

        {loading ? (
          <p>Loading quiz results...</p>
        ) : error ? (
          <p className="quiz-results-error">{error}</p>
        ) : (
          <>
            <div className="quiz-summary-cards">
              <div className="quiz-summary-card purple-card">
                <h3>Total Attempts</h3>
                <p>{totalAttempts}</p>
              </div>

              <div className="quiz-summary-card green-card">
                <h3>Average Score</h3>
                <p>{averageScore}</p>
              </div>

              <div className="quiz-summary-card orange-card">
                <h3>Highest Score</h3>
                <p>{highestScore}</p>
              </div>
            </div>

            <h3 className="quiz-history-title">Quiz History</h3>

            {results.length === 0 ? (
              <p className="quiz-results-empty">
                No quiz results found. Start a quiz!
              </p>
            ) : (
              <div className="quiz-results-table-wrapper">
                <table className="quiz-results-table">
                  <thead>
                    <tr>
                      <th>Quiz ID</th>
                      <th>Score</th>
                      <th>Completed At</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {results.map((result) => (
                      <tr key={result.id}>
                        <td>Quiz #{result.quiz_id}</td>
                        <td>
                          <span className="quiz-score">
                            {result.score}
                          </span>
                        </td>
                        <td>
                          {new Date(result.completed_at).toLocaleString()}
                        </td>
                        <td>
                          <span className="quiz-status">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default QuizResults;
