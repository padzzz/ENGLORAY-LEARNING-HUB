
import { useEffect, useState } from 'react';
import {
  getLessons,
  getUserProgress,
  completeLesson
} from '../services/api';

function Lessons({ user, courseId }) {
  const [lessons, setLessons] = useState([]);
  const [completedIds, setCompletedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [completingId, setCompletingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadLessons = async () => {
      try {
        setLoading(true);
        setError('');

        const [lessonData, progressData] = await Promise.all([
          getLessons(courseId),
          getUserProgress(user.id)
        ]);

        const allLessons = Array.isArray(lessonData)
          ? lessonData
          : lessonData.lessons || lessonData.data || [];

        const userProgress = Array.isArray(progressData)
          ? progressData
          : progressData.progress || [];

        const courseLessons = allLessons.filter(
          lesson => Number(lesson.course_id) === Number(courseId)
        );

        setLessons(courseLessons);

        setCompletedIds(
          userProgress.map(item => Number(item.lesson_id))
        );
      } catch (err) {
        setError(err.message || 'Failed to load lessons');
      } finally {
        setLoading(false);
      }
    };

    if (user?.id && courseId) {
      loadLessons();
    }
  }, [user?.id, courseId]);

  const handleComplete = async (lessonId) => {
    try {
      setCompletingId(lessonId);
      setMessage('');
      setError('');

      const result = await completeLesson({
        user_id: user.id,
        lesson_id: lessonId
      });

      setCompletedIds(prev => [...prev, Number(lessonId)]);

      setMessage(result.message || 'Lesson completed successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setCompletingId(null);
    }
  };

  if (loading) {
    return <p>Loading lessons...</p>;
  }

  return (
    <section className="lessons-section" id="lessons">
      <div className="section-heading">
        <p>KEEP LEARNING</p>
        <h2>Frontend Development Lessons</h2>
      </div>

      {message && <p>{message}</p>}
      {error && <p>{error}</p>}

      {lessons.length === 0 ? (
        <p>No lessons available for this course.</p>
      ) : (
        lessons.map(lesson => {
          const isCompleted = completedIds.includes(
            Number(lesson.id)
          );

          return (
            <div className="lesson-card" key={lesson.id}>
              <div>
                <h3>{lesson.title}</h3>
                <p>Lesson ID: {lesson.id}</p>
                <p>{lesson.description || 'Continue learning and improve your skills.'}</p>
                {lesson.video_url ? (
  <iframe
    src={lesson.video_url}
    title={lesson.title}
    width="100%"
    height="315"
    style={{
      border: 0,
      borderRadius: '12px',
      marginTop: '15px'
    }}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  />
) : (
  <p>Video not available.</p>
)}
              </div>

              <button
                type="button"
                disabled={isCompleted || completingId === lesson.id}
                onClick={() => handleComplete(lesson.id)}
              >
                {isCompleted
                  ? 'Completed ✓'
                  : completingId === lesson.id
                  ? 'Saving...'
                  : 'Complete Lesson'}
              </button>
            </div>
          );
        })
      )}
    </section>
  );
}

export default Lessons;
