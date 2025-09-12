export interface ITransport {
  transportId: number;
  mode: string;
  provider?: string;
  departureTime: string;
  arrivalTime: string;
  destinationId: number;
  tripId: number;
}