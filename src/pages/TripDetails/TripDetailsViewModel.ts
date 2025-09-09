import { IAccommodation, IActivity, IDestination, ITrip } from "../../types/models";
import { getDestinationsByTripId } from "../../api/destinationsApi";
import { getTripById } from "../../api/tripApi";
import { getActivitiesByDestinationIds } from "../../api/activityApi";
import { getAccommodationByDestinationIds } from "../../api/accommodationApi";

export class TripDetailsViewModel {

  static async fetchTrip(tripId: number): Promise<ITrip | null> {
    try {
      const response = await getTripById(tripId);
      return response.data;
    } catch (error) {
      console.error("Error fetching trip:", error);
      return null;
    }
  }

  static async fetchDestinationsWithActivities(tripId: number): Promise<IDestination[]> {
    try {
      const response = await getDestinationsByTripId(tripId);
      const destinations: IDestination[] = Array.isArray(response.data)
        ? response.data
        : [response.data];

      const destinationIds = destinations.map(d => d.destinationId);
      const activityRes = await getActivitiesByDestinationIds(destinationIds);

      const activitiesByDestinationId = activityRes.data.reduce((acc, activity) => {
        const destId = activity.destinationId;
        if (!acc[destId]) acc[destId] = [];
        acc[destId].push(activity);
        return acc;
      }, {} as Record<number, IActivity[]>);

      return destinations.map(dest => ({
        ...dest,
        activities: activitiesByDestinationId[dest.destinationId] || [],
      }));
    } catch (error) {
      console.error("Error fetching destinations with activities:", error);
      return [];
    }
  }

  static groupActivitiesByDate(activities?: IActivity[]): Record<string, IActivity[]> {
    const grouped: Record<string, IActivity[]> = {};
    (activities || []).forEach(activity => {
      if (!activity.scheduledStartTime) return;
      const startDate = new Date(activity.scheduledStartTime);
      if (isNaN(startDate.getTime())) return;
      const dateKey = startDate.toDateString();
      const arr = grouped[dateKey] || [];
      arr.push(activity);
      grouped[dateKey] = arr;
    });
    return grouped;
  }

    static async fetchAccommodations(destinationIds: number[]): Promise<IAccommodation[]> {
    try {
      const response = await getAccommodationByDestinationIds(destinationIds);
      return response.data;
    } catch (error) {
      console.error("Error fetching accommodations:", error);
      return [];
    }
  }
}
