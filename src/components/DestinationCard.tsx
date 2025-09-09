import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  useTheme,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ActivityCard from "./ActivityCard";
import AccommodationCard from "./AccommodationCard";
import { IActivity, IDestination } from "../types/models";
import { TripDetailsViewModel } from "../pages/TripDetails/TripDetailsViewModel";
import { useMediaQuery } from "@mui/material";

interface Props {
  destination: IDestination;
  todayString: string;
  defaultExpanded?: boolean;
}

const DestinationCard: React.FC<Props> = ({
  destination,
  todayString,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const groupedActivities = TripDetailsViewModel.groupActivitiesByDate(
    destination.activities
  );
  const sortedDates = Object.keys(groupedActivities).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime()
  );

  return (
    <Accordion
      expanded={expanded}
      onChange={() => setExpanded(!expanded)}
      sx={{
        width: "100%",
        mb: 2,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <AccordionSummary
        expandIcon={
          <ExpandMoreIcon sx={{ color: theme.palette.secondary.contrastText }} />
        }
        sx={{
          bgcolor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
          borderRadius: "3px",
          "& .MuiAccordionSummary-content": { flexDirection: "column" },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          {destination.destinationName}
        </Typography>
        <Typography variant="body2">
          {destination.arrivalDate
            ? new Date(destination.arrivalDate).toLocaleDateString()
            : "-"}{" "}
          →{" "}
          {destination.departureDate
            ? new Date(destination.departureDate).toLocaleDateString()
            : "-"}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {destination.country}
        </Typography>
      </AccordionSummary>

      <AccordionDetails sx={{ bgcolor: theme.palette.neutral.main }}>
        <Box
          display="flex"
          flexDirection={isMobile ? "column" : "row"}
          gap={2}
        >
          {/* Left: Activities (65% on desktop, full width on mobile) */}
          <Box flex={isMobile ? undefined : 0.65}>
            {destination.activities?.length ? (
              sortedDates.map((dateKey) => {
                const isToday = dateKey === todayString;
                return (
                  <Accordion key={dateKey} defaultExpanded={isToday} sx={{ mb: 1, boxShadow: 0 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>
                        {new Date(dateKey).toLocaleDateString(undefined, {
                          weekday: "long",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ p: 1 }}>
                      {groupedActivities[dateKey]?.map((activity: IActivity) => (
                        <ActivityCard
                          key={activity.activityId}
                          activity={activity}
                          isToday={isToday}
                        />
                      ))}
                    </AccordionDetails>
                  </Accordion>
                );
              })
            ) : (
              <Typography variant="body2" color="text.secondary">
                No activities added yet.
              </Typography>
            )}
          </Box>

          <Box flex={isMobile ? undefined : 0.35} minWidth={isMobile ? undefined : 250}>
            <AccommodationCard destinationId={destination.destinationId} />
          </Box>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default DestinationCard;