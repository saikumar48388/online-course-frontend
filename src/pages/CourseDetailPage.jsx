// src/pages/CourseDetailPage.jsx
import React, { useState, useMemo } from "react";
import {
  Typography,
  Paper,
  Button,
  Stack,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const {
    data,
    addAssignment,
    submitAssignment,
    enrollStudent,
    gradeSubmission,
  } = useData();
  const { user } = useAuth();

  const course = data.courses.find((c) => c.id === courseId);
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentDesc, setAssignmentDesc] = useState("");
  const [assignmentDue, setAssignmentDue] = useState("");

  const [submissionText, setSubmissionText] = useState("");
  const [file, setFile] = useState(null); // 👈 selected file

  const assignments = data.assignments.filter((a) => a.courseId === courseId);

  const studentSubmissions = useMemo(() => {
    if (!user) return [];
    return data.submissions.filter(
      (s) => s.courseId === courseId && s.studentName === user.name
    );
  }, [data.submissions, courseId, user]);

  const isEnrolled =
    user?.role === "student" &&
    data.enrollments.some(
      (e) => e.courseId === courseId && e.studentName === user.name
    );

  if (!course) {
    return <Typography variant="h5">Course not found.</Typography>;
  }

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!assignmentTitle.trim()) return;
    addAssignment({
      courseId,
      title: assignmentTitle.trim(),
      description: assignmentDesc.trim(),
      dueDate: assignmentDue || "",
    });
    setAssignmentTitle("");
    setAssignmentDesc("");
    setAssignmentDue("");
  };

  // 👇 now supports file upload
  const handleSubmitAssignment = (assignmentId) => {
    if (!submissionText.trim() && !file) return; // nothing to submit

    // function that actually calls context
    const doSubmit = (fileDataUrl = null) => {
      submitAssignment({
        courseId,
        assignmentId,
        studentName: user.name,
        content: submissionText.trim(),
        fileName: file ? file.name : null,
        fileType: file ? file.type : null,
        fileSize: file ? file.size : null,
        fileDataUrl: fileDataUrl, // base64 string or null
      });
      setSubmissionText("");
      setFile(null);
    };

    // if file chosen, read it as Data URL
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        doSubmit(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      doSubmit(null);
    }
  };

  const handleEnroll = () => {
    if (user && user.role === "student") {
      enrollStudent(courseId, user.name);
    }
  };

  return (
    <Stack spacing={3}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          {course.title}
        </Typography>
        <Typography sx={{ mb: 1 }}>{course.description}</Typography>
        <Typography variant="body2">Instructor: {course.instructor}</Typography>

        {user?.role === "student" && (
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              variant="contained"
              disabled={isEnrolled}
              onClick={handleEnroll}
            >
              {isEnrolled ? "Enrolled" : "Enroll in this course"}
            </Button>
          </Stack>
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Assignments
        </Typography>
        {assignments.length === 0 && (
          <Typography>No assignments yet.</Typography>
        )}

        <List>
          {assignments.map((a) => {
            const existingSubmission = studentSubmissions.find(
              (s) => s.assignmentId === a.id
            );

            const assignmentSubmissions = data.submissions.filter(
              (s) => s.courseId === courseId && s.assignmentId === a.id
            );

            return (
              <React.Fragment key={a.id}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={a.title}
                    secondary={
                      <>
                        <Typography variant="body2">
                          {a.description}
                        </Typography>
                        {a.dueDate && (
                          <Typography variant="caption" display="block">
                            Due: {a.dueDate}
                          </Typography>
                        )}

                        {/* Student view: show last submission + grade + file */}
                        {user?.role === "student" && existingSubmission && (
                          <>
                            <Typography
                              variant="caption"
                              display="block"
                              sx={{ mt: 1 }}
                            >
                              Your last submission at{" "}
                              {new Date(
                                existingSubmission.submittedAt
                              ).toLocaleString()}
                            </Typography>

                            {existingSubmission.fileName && (
                              <Typography
                                variant="caption"
                                display="block"
                                sx={{ mt: 0.5 }}
                              >
                                File:{" "}
                                <a
                                  href={existingSubmission.fileDataUrl}
                                  download={existingSubmission.fileName}
                                >
                                  {existingSubmission.fileName}
                                </a>
                              </Typography>
                            )}

                            {existingSubmission.grade != null && (
                              <Typography
                                variant="caption"
                                display="block"
                                sx={{ mt: 0.5 }}
                              >
                                Grade: {existingSubmission.grade}
                                {existingSubmission.feedback &&
                                  ` – Feedback: ${existingSubmission.feedback}`}
                              </Typography>
                            )}
                          </>
                        )}
                      </>
                    }
                  />
                </ListItem>

                {/* Student: submit area */}
                {user?.role === "student" && (
                  <ListItem sx={{ pl: 4 }}>
                    <Stack spacing={1} sx={{ width: "100%" }}>
                      <TextField
                        label="Your answer / link"
                        multiline
                        minRows={2}
                        value={submissionText}
                        onChange={(e) => setSubmissionText(e.target.value)}
                      />

                      {/* 👇 File input */}
                      <input
                        type="file"
                        onChange={(e) =>
                          setFile(e.target.files && e.target.files[0]
                            ? e.target.files[0]
                            : null)
                        }
                      />
                      {file && (
                        <Typography variant="caption">
                          Selected file: {file.name} ({Math.round(file.size / 1024)} KB)
                        </Typography>
                      )}

                      <Button
                        variant="outlined"
                        onClick={() => handleSubmitAssignment(a.id)}
                      >
                        Submit Assignment
                      </Button>
                    </Stack>
                  </ListItem>
                )}

                {/* Educator: see and grade submissions for this assignment */}
                {user?.role === "educator" && assignmentSubmissions.length > 0 && (
                  <ListItem sx={{ pl: 4 }}>
                    <Stack spacing={1} sx={{ width: "100%" }}>
                      <Typography variant="subtitle2">
                        Submissions for this assignment:
                      </Typography>
                      {assignmentSubmissions.map((s) => (
                        <Paper
                          key={s.id}
                          variant="outlined"
                          sx={{ p: 1.5, mb: 1 }}
                        >
                          <Typography variant="body2">
                            <strong>{s.studentName}</strong> submitted at{" "}
                            {new Date(s.submittedAt).toLocaleString()}
                          </Typography>

                          {s.content && (
                            <Typography
                              variant="body2"
                              sx={{ whiteSpace: "pre-wrap", mt: 0.5 }}
                            >
                              {s.content}
                            </Typography>
                          )}

                          {s.fileName && (
                            <Typography variant="body2" sx={{ mt: 0.5 }}>
                              File:{" "}
                              <a
                                href={s.fileDataUrl}
                                download={s.fileName}
                              >
                                {s.fileName}
                              </a>
                            </Typography>
                          )}

                          {s.grade != null && (
                            <Typography variant="body2" sx={{ mt: 0.5 }}>
                              Grade: {s.grade}
                              {s.feedback && ` – Feedback: ${s.feedback}`}
                            </Typography>
                          )}

                          <Button
                            size="small"
                            variant="outlined"
                            sx={{ mt: 1 }}
                            onClick={() => {
                              const grade = window.prompt(
                                "Enter grade/marks:",
                                s.grade ?? ""
                              );
                              if (grade === null) return;
                              const feedback = window.prompt(
                                "Enter feedback (optional):",
                                s.feedback ?? ""
                              );
                              if (feedback === null) return;
                              gradeSubmission(s.id, grade, feedback);
                            }}
                          >
                            {s.grade != null ? "Update Grade" : "Add Grade"}
                          </Button>
                        </Paper>
                      ))}
                    </Stack>
                  </ListItem>
                )}

                <Divider component="li" />
              </React.Fragment>
            );
          })}
        </List>

        {user?.role === "educator" && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" gutterBottom>
              Create New Assignment
            </Typography>
            <form onSubmit={handleCreateAssignment}>
              <Stack spacing={2}>
                <TextField
                  label="Title"
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  required
                />
                <TextField
                  label="Description"
                  value={assignmentDesc}
                  onChange={(e) => setAssignmentDesc(e.target.value)}
                  multiline
                  minRows={2}
                />
                <TextField
                  label="Due Date"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={assignmentDue}
                  onChange={(e) => setAssignmentDue(e.target.value)}
                />
                <Button type="submit" variant="contained">
                  Add Assignment
                </Button>
              </Stack>
            </form>
          </>
        )}
      </Paper>
    </Stack>
  );
}
