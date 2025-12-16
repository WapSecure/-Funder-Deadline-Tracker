"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";

const solutions = [
  {
    title: "Axios + AbortController (My Live Coding implementation)",
    description:
      "Client-side data fetching using Axios with AbortController for request cancellation. Includes loading and error states, live search, deadline calculations, filtering for approaching deadlines, and empty state handling.",
    opinion:
      "This approach provides full control over the request lifecycle and is ideal for live coding interviews and understanding async fundamentals, but it introduces repetitive boilerplate as the application grows.",
    path: "/solutions/axios-abort",
  },
  {
    title: "Fetch + AbortController",
    description:
      "Uses the native Fetch API with AbortController for cancellation. Implements the same UI features as the Axios solution, including search, deadline highlighting, filtering, and graceful loading and error handling.",
    opinion:
      "A lightweight, dependency-free option that works well for small applications, but requires more manual error handling and consistency discipline compared to Axios.",
    path: "/solutions/fetch-abort",
  },
  {
    title: "TanStack Query (Recommended)",
    description:
      "Declarative server-state management using TanStack Query. Handles caching, retries, and background refetching automatically, while still supporting search, deadline logic, filtering, and empty states.",
    opinion:
      "The recommended production approach for data-heavy applications due to reduced boilerplate, built-in caching, and improved resilience.",
    path: "/solutions/tanstack-query",
  },
  {
    title: "Service Layer Architecture (Abstraction of concerns)",
    description:
      "An optimized approach that separates data access logic into a dedicated service layer, while maintaining client-side control over UI state, filtering, deadline logic, and request cancellation.",
    opinion:
      "Improves scalability, testability, and maintainability, especially in larger or long-lived codebases with multiple consumers of the same API.",
    path: "/solutions/service-layer",
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Funder Deadline Tracker – Data Fetching Strategies
      </Typography>

      <Typography color="text.secondary" mb={4}>
        This project demonstrates multiple approaches to client-side data
        fetching in a ReactJs (Next.js) application using React hooks and
        Material UI. Each implementation satisfies the same functional
        requirements — including search, deadline awareness, filtering, loading
        and error states — while showcasing different architectural trade-offs.
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {solutions.map((solution) => (
          <Grid
            key={solution.title}
            size={{ xs: 12, md: 6 }}
            sx={{ display: "flex" }}
          >
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                borderRadius: 2,
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {solution.title}
                </Typography>

                <Typography mb={1}>{solution.description}</Typography>

                <Typography variant="body2" color="text.secondary">
                  <strong>Opinion:</strong> {solution.opinion}
                </Typography>
              </CardContent>

              <Box p={2} pt={0}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => router.push(solution.path)}
                >
                  View Implementation
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
