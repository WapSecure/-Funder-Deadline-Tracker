"use client";

import { Card, CardContent, Grid, Typography, Chip } from "@mui/material";
import { Funder } from "@/types/funder";

const TODAY = new Date("2025-12-15");

const daysUntil = (date: string) =>
  Math.ceil(
    (new Date(date).getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24)
  );

export default function FunderDeadlineTracker({
  funders,
}: {
  funders: Funder[];
}) {
  return (
    <Grid container spacing={3}>
      {funders.map((funder) => {
        const remaining = daysUntil(funder.deadline_date);
        const isUrgent = remaining <= 30;

        return (
          <Grid key={funder.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: isUrgent ? "2px solid #d32f2f" : "1px solid #e0e0e0",
                borderRadius: 2,
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {funder.name}
                </Typography>

                <Typography color="text.secondary">
                  {funder.focus_area}
                </Typography>

                <Typography mt={1}>
                  Deadline:{" "}
                  {new Date(funder.deadline_date).toLocaleDateString()}
                </Typography>

                {isUrgent && (
                  <Chip
                    label={`${remaining} days left`}
                    color="error"
                    size="small"
                    sx={{ mt: 2 }}
                  />
                )}
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
