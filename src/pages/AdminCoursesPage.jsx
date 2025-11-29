import React, { useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";

export default function AdminCoursesPage() {
  const { data, addCourse, updateCourse, deleteCourse } = useData();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [instructor, setInstructor] = useState("");
  const [category, setCategory] = useState("");

  const [editCourse, setEditCourse] = useState(null);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addCourse({
      title: title.trim(),
      description: desc.trim(),
      instructor: instructor.trim() || "Unknown",
      category: category.trim() || "General",
    });
    setTitle("");
    setDesc("");
    setInstructor("");
    setCategory("");
  };

  const handleUpdate = () => {
    if (!editCourse) return;
    updateCourse(editCourse.id, {
      title: editCourse.title,
      description: editCourse.description,
      instructor: editCourse.instructor,
      category: editCourse.category,
    });
    setEditCourse(null);
  };

  return (
    <Stack spacing={4}>
      <div>
        <Typography variant="h4" gutterBottom>
          Manage Courses
        </Typography>
        <form onSubmit={handleCreate}>
          <Stack spacing={2} sx={{ maxWidth: 500 }}>
            <TextField
              label="Course Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <TextField
              label="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              multiline
              minRows={2}
            />
            <TextField
              label="Instructor"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
            />
            <TextField
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Button type="submit" variant="contained">
              Create Course
            </Button>
          </Stack>
        </form>
      </div>

      <div>
        <Typography variant="h5" gutterBottom>
          Existing Courses
        </Typography>
        <Grid container spacing={3}>
          {data.courses.map((course) => (
            <Grid key={course.id} item xs={12} sm={6} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {course.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {course.description}
                  </Typography>
                  <Typography variant="caption" display="block">
                    Instructor: {course.instructor}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => setEditCourse({ ...course })}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => deleteCourse(course.id)}
                  >
                    Delete
                  </Button>
                  <Button
                    size="small"
                    component={Link}
                    to={`/courses/${course.id}`}
                  >
                    Open
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </div>

      {/* Edit Dialog */}
      <Dialog
        open={!!editCourse}
        onClose={() => setEditCourse(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Course</DialogTitle>
        {editCourse && (
          <>
            <DialogContent>
              <Stack spacing={2} sx={{ mt: 1 }}>
                <TextField
                  label="Course Title"
                  value={editCourse.title}
                  onChange={(e) =>
                    setEditCourse((prev) => ({ ...prev, title: e.target.value }))
                  }
                />
                <TextField
                  label="Description"
                  value={editCourse.description}
                  onChange={(e) =>
                    setEditCourse((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  multiline
                  minRows={2}
                />
                <TextField
                  label="Instructor"
                  value={editCourse.instructor}
                  onChange={(e) =>
                    setEditCourse((prev) => ({
                      ...prev,
                      instructor: e.target.value,
                    }))
                  }
                />
                <TextField
                  label="Category"
                  value={editCourse.category}
                  onChange={(e) =>
                    setEditCourse((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                />
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setEditCourse(null)}>Cancel</Button>
              <Button variant="contained" onClick={handleUpdate}>
                Save
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Stack>
  );
}
