
import { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import CourseDetails from './components/CourseDetails';
import Quizzes from './components/Quizzes';
import QuizAttempt from './components/QuizAttempt';
import Progress from './components/Progress';
import Achievements from './components/Achievements';
import QuizResults from './components/QuizResults';

import Login from './components/Login';
import Register from './components/Register';

import './App.css';

function App() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });

  const [authPage, setAuthPage] = useState('login');

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setSelectedQuiz(null);
    setSelectedCourse(null);
    setAuthPage('login');
  };

  return (
    <>
      {!user ? (
        authPage === 'login' ? (
          <Login
            onLogin={handleLogin}
            onShowRegister={() => setAuthPage('register')}
          />
        ) : (
          <Register
            onRegister={() => setAuthPage('login')}
            onShowLogin={() => setAuthPage('login')}
          />
        )
      ) : (
        <>
          <Navbar user={user} onLogout={handleLogout} />

          <p>Logged-in User ID: {user.id}</p>

          {selectedQuiz ? (
            <QuizAttempt
              quiz={selectedQuiz}
              onBack={() => setSelectedQuiz(null)}
            />
          ) : selectedCourse ? (
            <CourseDetails
              courseId={selectedCourse}
              onBack={() => setSelectedCourse(null)}
              user={user}
            />
          ) : (
            <>
              <Hero />

              <Courses onViewCourse={setSelectedCourse} />

              <Quizzes onStartQuiz={setSelectedQuiz} />

              <Progress user={user} />

              <Achievements />

              <QuizResults />
            </>
          )}
        </>
      )}

      <footer className="footer">
        <p>© 2026 ENGLORAY Learning Hub. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;