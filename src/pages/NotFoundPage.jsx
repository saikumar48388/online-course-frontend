import React from "react";
import { Typography, Paper, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        404 – Page Not Found
      </Typography>
      <Typography sx={{ mb: 2 }}>
        The page you are looking for does not exist.
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Go Home
      </Button>
    </Paper>
  );
}
