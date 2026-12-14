
import { useEffect, useState } from 'react';
import { getAchievements } from '../services/api';

function Achievements() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const data = await getAchievements(2);

        setAchievements(
          Array.isArray(data) ? data : data.achievements || []
        );
      } catch (err) {
        console.error('Achievements Error:', err);
        setError('Unable to load achievements');
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  return (
    <section className="achievements-section" id="achievements">
      <div className="section-heading">
        <p>CELEBRATE YOUR SUCCESS</p>
        <h2>Your Achievements</h2>
      </div>

      {loading && <p>Loading achievements...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && achievements.length === 0 && (
        <div className="achievement-card">
          <div className="achievement-icon">🏆</div>
          <h3>Learning Champion</h3>
          <p>Complete lessons and quizzes to earn achievements.</p>
        </div>
      )}

      {!loading && !error && achievements.map((achievement) => (
        <div className="achievement-card" key={achievement.id}>
          <div className="achievement-icon">🏆</div>
          <h3>{achievement.title}</h3>
          <p>{achievement.description}</p>
          <p>Points: {achievement.points}</p>
          <p>Badge: {achievement.badge_name}</p>
        </div>
      ))}
    </section>
  );
}

export default Achievements;

