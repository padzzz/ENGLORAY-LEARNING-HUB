
function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="hero-tag">WELCOME TO ENGLORAY</p>

        <h1>
          Learn Skills.
          <br />
          Build Your <span>Future.</span>
        </h1>

        <p className="hero-description">
          Improve your knowledge with interactive lessons,
          quizzes and practical learning experiences.
        </p>

        <a href="#courses" className="start-btn">
          Explore Courses
        </a>
      </div>

      <div className="hero-card">
        <div className="hero-icon">📚</div>
        <h2>Learn. Practice. Achieve.</h2>
        <p>Your learning journey starts here!</p>
      </div>
    </section>
  );
}

export default Hero;
