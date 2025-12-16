"use client";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Funder } from "@/types/funder";
import FunderDeadlineTracker from "@/components/features/FunderDeadlineTracker/FunderDeadlineTracker";

const TODAY = new Date("2025-12-15");

const daysUntil = (date: string) =>
  Math.ceil(
    (new Date(date).getTime() - TODAY.getTime()) /
      (1000 * 60 * 60 * 24)
  );

export default function AxiosAbortPage() {
  const router = useRouter();

  const [funders, setFunders] = useState<Funder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [approachingOnly, setApproachingOnly] = useState(false);

  const controllerRef = useRef<AbortController | null>(null);

  const loadFunders = async () => {
    controllerRef.current?.abort();
    controllerRef.current = new AbortController();

    try {
      setLoading(true);
      setError(null);

      const { data } = await axios.get<Funder[]>(
        "https://api.mocki.io/v2/91kimvcg/grants",
        { signal: controllerRef.current.signal }
      );

      setFunders(data);
    } catch (err: any) {
      if (err.name !== "CanceledError") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFunders();
    return () => controllerRef.current?.abort();
  }, []);

  const filtered = useMemo(() => {
    return funders.filter(
      (f) =>
        (f.name ?? "")
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        (!approachingOnly ||
          daysUntil(f.deadline_date) <= 30)
    );
  }, [funders, search, approachingOnly]);

  if (loading)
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

  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box p={4}>
      <Button onClick={() => router.push("/")} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Typography variant="h5" mb={2}>
        Axios + AbortController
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
