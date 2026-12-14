
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <h2 className="logo">ENGLORAY</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#courses">Courses</a>
        <a href="#lessons">Lessons</a>
        <a href="#quizzes">Quizzes</a>
        <a href="#progress">Progress</a>
        <a href="#achievements">Achievements</a>
      </div>

      {user && (
        <div className="nav-user">
          <span>Welcome, {user.name}</span>
          <button className="login-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
