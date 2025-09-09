import axios from "axios";
import { IActivity } from "../types/models";

const api = axios.create({
  baseURL: "https://localhost:7297/api",
  withCredentials: false,
});

export const getActivitiesByDestinationIds = (destinationIds: number[]) => {
  return api.post<IActivity[]>("/Activity/activities-by-destination-ids", destinationIds);
};
