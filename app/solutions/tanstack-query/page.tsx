"use client";

import {
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchFunders } from "@/services/funders.service";
import { Funder } from "@/types/funder";
import FunderDeadlineTracker from "@/components/features/FunderDeadlineTracker/FunderDeadlineTracker";

const TODAY = new Date("2025-12-15");

const daysUntil = (date: string) =>
  Math.ceil(
    (new Date(date).getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24)
  );

export default function TanstackQueryPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [approachingOnly, setApproachingOnly] = useState(false);

  const { data, isLoading, isError } = useQuery<Funder[]>({
    queryKey: ["funders"],
    queryFn: ({ signal }) => fetchFunders({ signal }),
  });

  const filtered = useMemo(() => {
    return (data ?? []).filter(
      (f) =>
        (f.name ?? "").toLowerCase().includes(search.toLowerCase()) &&
        (!approachingOnly || daysUntil(f.deadline_date) <= 30)
    );
  }, [data, search, approachingOnly]);

  if (isLoading)
    return (
      <Box
        minHeight="60vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress />
      </Box>
    );

  if (isError) return <Typography>Error loading funders</Typography>;

  return (
    <Box p={4}>
      <Button onClick={() => router.push("/")} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Typography variant="h5" mb={2}>
        TanStack Query (Recommended)
      </Typography>

      <Box display="flex" gap={2} mb={3}>
        <TextField
          label="Search funders"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />
        <Button
          variant={approachingOnly ? "contained" : "outlined"}
          onClick={() => setApproachingOnly((p) => !p)}
        >
          Deadlines Approaching
        </Button>
      </Box>

      {filtered.length === 0 ? (
        <Typography color="text.secondary">
          No funders match your criteria.
        </Typography>
      ) : (
        <FunderDeadlineTracker funders={filtered} />
      )}
    </Box>
  );
}
