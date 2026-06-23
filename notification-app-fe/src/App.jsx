import React, { useMemo, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  Stack,
  Box,
  Divider,
} from "@mui/material";

import { NotificationFilter } from "./components/NotificationFilter";
import { useNotifications } from "./hooks/useNotifications";

const priorityWeights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function App() {
  const { notifications, loading, error } = useNotifications();

  const [filter, setFilter] = useState("All");

  const topNotifications = useMemo(() => {
    let filtered = [...notifications];

    if (filter !== "All") {
      filtered = filtered.filter(
        (n) => n.Type === filter
      );
    }

    return filtered
      .sort((a, b) => {
        const weightDiff =
          priorityWeights[b.Type] -
          priorityWeights[a.Type];

        if (weightDiff !== 0) {
          return weightDiff;
        }

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      })
      .slice(0, 10);
  }, [notifications, filter]);

  const getChipColor = (type) => {
    switch (type) {
      case "Placement":
        return "success";
      case "Result":
        return "primary";
      case "Event":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Priority Inbox
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          mb={3}
        >
          Top 10 notifications sorted by
          priority and recency.
        </Typography>

        <NotificationFilter
          value={filter}
          onChange={setFilter}
        />

        <Divider sx={{ my: 3 }} />

        {loading && (
          <Typography>
            Loading notifications...
          </Typography>
        )}

        {error && (
          <Typography color="error">
            Failed to load notifications.
          </Typography>
        )}

        <Stack spacing={2}>
          {topNotifications.map((notification) => (
            <Card
              key={notification.ID}
              variant="outlined"
            >
              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Chip
                    label={notification.Type}
                    color={getChipColor(
                      notification.Type
                    )}
                  />
                </Box>

                <Typography variant="h6">
                  {notification.Message}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  mt={1}
                >
                  {notification.Timestamp}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {!loading &&
          topNotifications.length === 0 && (
            <Typography
              align="center"
              color="text.secondary"
              sx={{ mt: 4 }}
            >
              No notifications found.
            </Typography>
          )}
      </Paper>
    </Container>
  );
}

export default App;