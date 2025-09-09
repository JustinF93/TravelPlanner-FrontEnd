import { ITrip } from "../../types/models";
import { getTripsByUser, createTrip as createTripApi, updateTrip as updateTripApi, deleteTrip as deleteTripApi } from "../../api/tripApi";

export class TripViewModel implements ITrip {
  tripId?: number = 1;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  userID: number;

  constructor(data: {
    tripId?: number;
    title: string;
    description?: string;
    startDate: Date | string;
    endDate: Date | string;
    userID: number;
  }) {
    this.tripId = data.tripId;
    this.title = data.title;
    this.description = data.description;
    this.startDate = new Date(data.startDate);
    this.endDate = new Date(data.endDate);
    this.userID = data.userID;
  }

  get dateRange(): string {
    return `${this.startDate.toLocaleDateString()} - ${this.endDate.toLocaleDateString()}`;
  }

  static async fetchTripsByUser(userId: number): Promise<TripViewModel[]> {
    try {
      const response = await getTripsByUser(userId);
      const tripsArray: ITrip[] = response.data ?? [];
      return tripsArray.map((trip) => new TripViewModel(trip));
    } catch (error) {
      console.error("Error fetching trips:", error);
      return [];
    }
  }

  static async createTrip(trip: Omit<ITrip, "tripId">): Promise<TripViewModel> {
    const response = await createTripApi(trip.userID, trip);
    return new TripViewModel(response.data);
  }

  static async updateTrip(trip: TripViewModel): Promise<TripViewModel> {
    if (!trip.tripId) throw new Error("Trip must have an ID to update");
    const response = await updateTripApi(trip.tripId, trip);
    return new TripViewModel(response.data);
  }

  static async deleteTrip(tripId: number): Promise<void> {
    await deleteTripApi(tripId);
  }
}