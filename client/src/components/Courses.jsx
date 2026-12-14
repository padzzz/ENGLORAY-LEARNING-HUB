
function Courses({ onViewCourse }){
  const courses = [
    {
      id: 2,
      title: "Full Stack Web Development",
      description:
        "Build modern websites and dynamic web applications by learning frontend and backend technologies from scratch.",
      icon: "💻",
      level: "Beginner Friendly",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB"],
    },
    {
      id: 3,
      title: "Frontend Development",
      description:
        "Learn to create beautiful, responsive and interactive websites using modern frontend technologies.",
      icon: "🎨",
      level: "Beginner Friendly",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
    },
    {
      id: 4,
      title: "Backend Development",
      description:
        "Learn server-side programming, API development and database management to build powerful applications.",
      icon: "⚙️",
      level: "Intermediate",
      skills: ["Node.js", "Express.js", "MongoDB", "REST API", "SQL"],
    },
    {
      id: 5,
      title: "Java Programming",
      description:
        "Master Java programming fundamentals and object-oriented concepts through practical coding.",
      icon: "☕",
      level: "Beginner Friendly",
      skills: ["Java", "OOP", "Collections", "Exception Handling", "JDBC"],
    },
  ];

  return (
    <section className="courses-section" id="courses">
      <div className="section-heading">
        <p>WHAT YOU CAN LEARN</p>
        <h2>Explore Our Courses</h2>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <div className="course-icon">
              {course.icon}
            </div>

            <h3>{course.title}</h3>

            <p>{course.description}</p>

            <div className="course-level">
              ✨ {course.level}
            </div>

            <h4 className="course-learn-title">
              What You'll Learn
            </h4>

            <div className="course-tags">
              {course.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <button
  type="button"
  onClick={() => onViewCourse(course.id)}
>
  View Course →
</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
