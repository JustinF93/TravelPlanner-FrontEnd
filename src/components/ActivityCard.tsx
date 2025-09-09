import React from "react";
import {
  Card,
  CardActions,
  Typography,
  Box,
  IconButton,
  Tooltip,
  useTheme,
} from "@mui/material";
import { Edit, Visibility } from "@mui/icons-material";
import { IActivity } from "../types/models";

interface Props {
  activity: IActivity;
  isToday?: boolean;
}

const ActivityCard: React.FC<Props> = ({ activity, isToday }) => {
  const theme = useTheme();

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 2,
        p: 2,
        bgcolor: isToday ? theme.palette.accent.main : theme.palette.neutral.main,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        mb: 1,
      }}
    >
      <Box>
        <Typography variant="h6" color="primary">
          {activity.venue || "Unnamed Venue"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Duration:</strong>{" "}
          {activity.scheduledStartTime
            ? new Date(activity.scheduledStartTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "N/A"}{" "}
          –{" "}
          {activity.scheduledEndTime
            ? new Date(activity.scheduledEndTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "N/A"}
        </Typography>
        {activity.description && (
          <Typography variant="body2">
            <strong>Description:</strong> {activity.description}
          </Typography>
        )}
        {activity.confirmationNumber && (
          <Typography variant="body2" color="text.secondary">
            <strong>Confirmation #:</strong> {activity.confirmationNumber}
          </Typography>
        )}
      </Box>

      <CardActions sx={{ mt: 1, justifyContent: "flex-end" }}>
        <Tooltip title="View Details">
          <IconButton
            sx={{ color: theme.palette.primary.main }}
            onClick={() => console.log("View details", activity.activityId)}
          >
            <Visibility />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit Activity">
          <IconButton
            sx={{ color: theme.palette.secondary.main }}
            onClick={() => console.log("Edit", activity.activityId)}
          >
            <Edit />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default ActivityCard;
