import axios from "axios";
import { IAccommodation } from "../models";

const api = axios.create({
  baseURL: "https://localhost:7297/api",
  withCredentials: false,
});

export const getAccommodationByDestinationIds = (destinationIds: number[]) => {
  return api.post<IAccommodation[]>("/Accommodation/accommodation-by-destination-ids", destinationIds);
};