
import { useEffect, useState } from 'react';
import {
  getUserProgress,
  getEnrolledCourses,
  getCourseProgress
} from '../services/api';

function Progress({ user }) {
  const [courses, setCourses] = useState([]);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setLoading(true);
        setError('');

        if (!user?.id) {
          setCourses([]);
          return;
        }

        const [enrollmentData, userProgress] = await Promise.all([
          getEnrolledCourses(user.id),
          getUserProgress(user.id)
        ]);

        const enrolled = enrollmentData.enrolledCourses || [];
        setCompletedLessons(userProgress.total_completed || 0);

        const courseProgress = await Promise.all(
          enrolled.map(async (course) => {
            const data = await getCourseProgress(
              user.id,
              course.course_id
            );

            return {
              ...course,
              totalLessons: data.total_lessons,
              completed: data.completed_lessons,
              percentage: data.completion_percentage
            };
          })
        );

        setCourses(courseProgress);
      } catch (err) {
        console.error('Progress Error:', err);
        setError('Unable to load learning progress.');
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [user?.id]);

  return (
    <section className="progress-section" id="progress">
      <div className="section-heading">
        <p>YOUR LEARNING JOURNEY</p>
        <h2>Learning Progress</h2>
      </div>

      {loading ? (
        <p>Loading progress...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="progress-card">
            <h3>Overall Completed Lessons</h3>
            <h2>{completedLessons}</h2>
            <p>Keep learning to improve your progress!</p>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <div className="progress-card" key={course.course_id}>
                <h3>{course.title}</h3>

                <h2>{course.percentage}%</h2>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.percentage}%` }}
                  ></div>
                </div>

                <p>
                  {course.completed} / {course.totalLessons} lessons completed
                </p>
              </div>
            ))}
          </div>

          {courses.length === 0 && (
            <p>Enroll in a course to track your progress.</p>
          )}
        </>
      )}
    </section>
  );
}

export default Progress;
