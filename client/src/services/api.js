
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getCourses = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`);

    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }

    return await response.json();
  } catch (error) {
    console.error("Courses API Error:", error);
    throw error;
  }
};

export const getQuizzes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/quizzes`);

    if (!response.ok) {
      throw new Error("Failed to fetch quizzes");
    }

    return await response.json();
  } catch (error) {
    console.error("Quizzes API Error:", error);
    throw error;
  }
};

export const getLessons = async (courseId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/lessons/course/${courseId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch lessons");
    }

    return await response.json();
  } catch (error) {
    console.error("Lessons API Error:", error);
    throw error;
  }
};
export const getQuestions = async (quizId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/questions/${quizId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch questions");
    }

    return await response.json();
  } catch (error) {
    console.error("Questions API Error:", error);
    throw error;
  }
};
export const saveQuizResult = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz-results`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

   if (!response.ok) {
  const errorData = await response.json();
  console.log("Backend Error:", errorData);
  throw new Error(errorData.message || "Failed to save quiz result");
}

    return await response.json();
  } catch (error) {
    console.error("Save Quiz Result Error:", error);
    throw error;
  }
};
// Get All Quiz Results
export const getQuizResults = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/quiz-results`);

    if (!response.ok) {
      throw new Error("Failed to fetch quiz results");
    }

    return await response.json();
  } catch (error) {
    console.error("Quiz Results API Error:", error);
    throw error;
  }
};
// Get User Achievements
export const getAchievements = async (userId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/achievements/${userId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch achievements");
    }

    return await response.json();
  } catch (error) {
    console.error("Achievements API Error:", error);
    throw error;
  }
};

// Student Registration
export const registerUser = async (data) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Registration failed");
  }

  return result;
};

// Student Login
export const loginUser = async (data) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Login failed");
  }

  return result;
};
// Get Student Learning Progress
export const getUserProgress = async (userId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/progress/${userId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch learning progress");
    }

    return await response.json();
  } catch (error) {
    console.error("Progress API Error:", error);
    throw error;
  }
};

export const getCourseProgress = async (userId, courseId) => {
  const response = await fetch(
    `${API_BASE_URL}/progress/${userId}/course/${courseId}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch course progress');
  }

  return await response.json();
};

export const getEnrolledCourses = async (userId) => {
  const response = await fetch(
    `${API_BASE_URL}/enrollments/${userId}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch enrolled courses');
  }

  return await response.json();
};
// Complete a lesson
export const completeLesson = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to complete lesson");
    }

    return result;
  } catch (error) {
    console.error("Complete Lesson Error:", error);
    throw error;
  }
};
