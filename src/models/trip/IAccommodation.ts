export interface IAccommodation {
  accommodationId: number;
  name: string;
  address?: string;
  checkInDate: Date;
  checkOutDate: Date;
  notes?: string;
  destinationId: number;
}