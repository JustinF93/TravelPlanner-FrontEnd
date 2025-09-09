export interface IUser {
  id: number;
  name: string;
  email: string;
}

export interface ITrip {
  tripId?: number;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  userID: number;
}

export interface IDestination {
  destinationId: number;
  destinationName: string;
  country?: string;
  arrivalDate: Date;
  departureDate: Date;
  tripId: number;
  activities?: IActivity[];
  accommodation?: IAccommodation[];
}

export interface ITransport {
  transportId: number;
  mode: string;
  provider?: string;
  departureTime: string;
  arrivalTime: string;
  destinationId: number;
  tripId: number;
}
export interface IActivity {
  activityId: number;
  venue: string;
  description?: string;
  scheduledStartTime?: Date;
  scheduledEndTime?: Date;
  confirmationNumber?: string;
  phoneNumber?: string;
  notes?: string;
  destinationId: number;
}
export interface IAccommodation {
  accommodationId: number;
  name: string;
  address?: string;
  checkInDate: Date;
  checkOutDate: Date;
  notes?: string;
  destinationId: number;
}