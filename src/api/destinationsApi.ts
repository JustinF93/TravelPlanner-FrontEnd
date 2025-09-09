import axios from "axios";
import { IDestination } from "../types/models";

const api = axios.create({
  baseURL: "https://localhost:7297/api", 
  withCredentials: false,
});


export const getDestinationsByTripId = (tripId: number) =>
  api.get<IDestination[]>(`/Destination/${tripId}`);