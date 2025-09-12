import { IAccommodation } from "./IAccommodation";
import { IActivity } from "./IActivity";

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