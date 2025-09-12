export interface ITrip {
  tripId?: number;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  userID: number;
}