
import { useEffect, useState } from 'react';
import { getEnrolledCourses } from '../services/api';
import Lessons from './Lessons';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

function CourseDetails({ courseId, onBack, user }) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE_URL}/courses/${courseId}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch course details');
        }

        const data = await response.json();
        setCourse(data.course);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseId]);

  // Check whether the student is already enrolled
  useEffect(() => {
    const checkEnrollment = async () => {
      try {
        const data = await getEnrolledCourses(user.id);

        const enrolledCourses = Array.isArray(data)
          ? data
          : data.enrolledCourses || [];

        const enrolled = enrolledCourses.some(
          item => Number(item.course_id) === Number(courseId)
        );

        setIsEnrolled(enrolled);
      } catch (error) {
        console.error('Enrollment Check Error:', error);
      }
    };

    if (user?.id) {
      checkEnrollment();
    }
  }, [user?.id, courseId]);

  const handleEnroll = async () => {
    if (!user?.id) {
      setMessage('Please login to enroll.');
      return;
    }

    try {
      setEnrolling(true);
      setMessage('');

      const response = await fetch(
        `${API_BASE_URL}/enrollments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            user_id: user.id,
            course_id: courseId
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Enrollment failed');
      }

      setIsEnrolled(true);
      setMessage('Successfully enrolled in this course! ❤️');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <h2>Loading course details...</h2>;

  if (!course) {
    return (
      <section className="courses-section">
        <button onClick={onBack}>← Back to Courses</button>
        <p>Course not found.</p>
        {message && <p>{message}</p>}
      </section>
    );
  }

  return (
    <section className="courses-section">
      <button onClick={onBack}>← Back to Courses</button>

      <div className="course-card">
        <h2>{course.title}</h2>
        <p>{course.description}</p>

        <h4>Instructor</h4>
        <p>{course.instructor || 'Admin'}</p>

        {!isEnrolled ? (
          <button
            type="button"
            onClick={handleEnroll}
            disabled={enrolling}
          >
            {enrolling ? 'Enrolling...' : 'Enroll Now'}
          </button>
        ) : (
          <p>✓ You are enrolled in this course!</p>
        )}

        {message && <p>{message}</p>}
      </div>

      {isEnrolled && (
        <Lessons
          user={user}
          courseId={courseId}
        />
      )}
    </section>
  );
}

export default CourseDetails;
