import axios, { AxiosResponse } from "axios";
import { ITrip } from "../types/models";

const api = axios.create({
  baseURL: "https://localhost:7297/api",
  withCredentials: false,
});

export const getTripsByUser = (userId: number) => {
  return axios.get<ITrip[]>(`/api/Trip/user/${userId}`);
};

export const getTripById = (tripId: number): Promise<AxiosResponse<ITrip>> =>
  api.get(`/Trip/${tripId}`);

export const createTrip = (
  userId: number,
  trip: Omit<ITrip, "tripId">
): Promise<AxiosResponse<ITrip>> => api.post(`/Trip/${userId}`, trip);

export const updateTrip = (
  tripId: number,
  trip: ITrip
): Promise<AxiosResponse<ITrip>> => api.put(`/Trip/${tripId}`, trip);

// Delete a trip
export const deleteTrip = (
  tripId: number
): Promise<AxiosResponse<void>> =>
  api.delete(`/Trip/${tripId}`);

