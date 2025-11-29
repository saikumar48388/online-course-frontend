import React, { useMemo } from "react";
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { useData } from "../context/DataContext.jsx";

export default function AdminStudentsPage() {
  const { data } = useData();

  // Build a progress table: student, course, submissions, assignments, avg grade
  const rows = useMemo(() => {
    const result = [];
    data.enrollments.forEach((enroll) => {
      const course = data.courses.find((c) => c.id === enroll.courseId);
      const studentName = enroll.studentName;
      const courseAssignments = data.assignments.filter(
        (a) => a.courseId === enroll.courseId
      );
      const studentSubmissions = data.submissions.filter(
        (s) =>
          s.courseId === enroll.courseId && s.studentName === studentName
      );
      const submittedCount = studentSubmissions.length;
      const totalAssignments = courseAssignments.length;

      // compute average numeric grade if available
      const numericGrades = studentSubmissions
        .map((s) => parseFloat(s.grade))
        .filter((g) => !Number.isNaN(g));
      let averageGrade = null;
      if (numericGrades.length > 0) {
        averageGrade =
          numericGrades.reduce((a, b) => a + b, 0) / numericGrades.length;
      }

      result.push({
        studentName,
        courseTitle: course?.title || enroll.courseId,
        submittedCount,
        totalAssignments,
        averageGrade,
      });
    });
    return result;
  }, [data]);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Student Progress
      </Typography>
      {rows.length === 0 ? (
        <Typography>No enrollments yet.</Typography>
      ) : (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Student</TableCell>
              <TableCell>Course</TableCell>
              <TableCell>Assignments Submitted</TableCell>
              <TableCell>Total Assignments</TableCell>
              <TableCell>Average Grade</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r, idx) => (
              <TableRow key={idx}>
                <TableCell>{r.studentName}</TableCell>
                <TableCell>{r.courseTitle}</TableCell>
                <TableCell>{r.submittedCount}</TableCell>
                <TableCell>{r.totalAssignments}</TableCell>
                <TableCell>
                  {r.averageGrade != null ? r.averageGrade.toFixed(1) : "-"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}
