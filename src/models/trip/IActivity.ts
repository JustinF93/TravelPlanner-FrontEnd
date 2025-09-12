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