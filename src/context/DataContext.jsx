// src/context/DataContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios"; // using axios directly

const DataContext = createContext(null);
const STORAGE_KEY = "ocms_data";

const initialData = {
  courses: [
    {
      id: "c1",
      title: "Intro to Programming",
      description: "Learn basics of programming using Python.",
      instructor: "Dr. Smith",
      category: "Computer Science",
    },
    {
      id: "c2",
      title: "Web Development Fundamentals",
      description: "HTML, CSS, JavaScript for beginners.",
      instructor: "Prof. Johnson",
      category: "Web Development",
    },
  ],
  assignments: [
    {
      id: "a1",
      courseId: "c1",
      title: "Variables & Data Types",
      description: "Write a program with variables.",
      dueDate: "2025-12-10",
    },
    {
      id: "a2",
      courseId: "c2",
      title: "Responsive Layout",
      description: "Create a responsive web page.",
      dueDate: "2025-12-15",
    },
  ],
  submissions: [],
  enrollments: [],
};

// 🔹 Dummy API function lives here (no external import)
async function fetchCoursesFromDummyApi() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts?_limit=3"
  );

  return response.data.map((post) => ({
    id: `api-${post.id}`,
    title: post.title,
    description: post.body,
    instructor: "API Instructor",
    category: "API Sample",
    source: "api",
  }));
}

export function DataProvider({ children }) {
  const [data, setData] = useState(initialData);

  // Load from localStorage once on startup
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setData(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse stored data", e);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // 🔹 Axios dummy API integration: add extra courses once
  useEffect(() => {
    async function loadApiCourses() {
      try {
        const apiCourses = await fetchCoursesFromDummyApi();
        setData((prev) => {
          const alreadyHasApi = prev.courses.some(
            (c) => c.source === "api"
          );
          if (alreadyHasApi) return prev;
          return {
            ...prev,
            courses: [...prev.courses, ...apiCourses],
          };
        });
      } catch (err) {
        console.error("Failed to fetch courses from API", err);
      }
    }

    loadApiCourses();
  }, []);

  // ---------- CRUD helpers ----------

  const addCourse = (course) => {
    setData((prev) => ({
      ...prev,
      courses: [...prev.courses, { ...course, id: `c${Date.now()}` }],
    }));
  };

  const updateCourse = (courseId, updates) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, ...updates } : c
      ),
    }));
  };

  const deleteCourse = (courseId) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
      assignments: prev.assignments.filter((a) => a.courseId !== courseId),
      enrollments: prev.enrollments.filter((e) => e.courseId !== courseId),
      submissions: prev.submissions.filter((s) => s.courseId !== courseId),
    }));
  };

  const addAssignment = (assignment) => {
    setData((prev) => ({
      ...prev,
      assignments: [
        ...prev.assignments,
        { ...assignment, id: `a${Date.now()}` },
      ],
    }));
  };

  const submitAssignment = (submission) => {
    setData((prev) => {
      const others = prev.submissions.filter(
        (s) =>
          !(
            s.assignmentId === submission.assignmentId &&
            s.studentName === submission.studentName
          )
      );
      return {
        ...prev,
        submissions: [
          ...others,
          {
            ...submission,
            id: `s${Date.now()}`,
            submittedAt: new Date().toISOString(),
            grade: null,
            feedback: "",
          },
        ],
      };
    });
  };

  const gradeSubmission = (submissionId, grade, feedback) => {
    setData((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === submissionId ? { ...s, grade, feedback } : s
      ),
    }));
  };

  const enrollStudent = (courseId, studentName) => {
    setData((prev) => {
      const exists = prev.enrollments.some(
        (e) => e.courseId === courseId && e.studentName === studentName
      );
      if (exists) return prev;
      return {
        ...prev,
        enrollments: [...prev.enrollments, { courseId, studentName }],
      };
    });
  };

  return (
    <DataContext.Provider
      value={{
        data,
        addCourse,
        updateCourse,
        deleteCourse,
        addAssignment,
        submitAssignment,
        gradeSubmission,
        enrollStudent,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error("useData must be used inside a DataProvider");
  }
  return ctx;
}
const addAssignment = (assignment) => {
  setData(prev => ({
    ...prev,
    assignments: [...prev.assignments, { ...assignment, id: `a${Date.now()}` }]
  }));
};

const updateAssignment = (id, updated) => {
  setData(prev => ({
    ...prev,
    assignments: prev.assignments.map(a => a.id === id ? { ...a, ...updated } : a)
  }));
};

const deleteAssignment = (id) => {
  setData(prev => ({
    ...prev,
    assignments: prev.assignments.filter(a => a.id !== id),
    submissions: prev.submissions.filter(s => s.assignmentId !== id)
  }));
};

