import { Flight } from "./flight.model";

export interface CreateAirport {
  name: string;
  iataCode: string;
  city: string;
  country: string;
  timezone: string;
  latitude: number;
  longitude: number;
}
// export interface Airport {
//   id: number;
//   name: string;
//   iataCode: string;
//   // city: string;
//   // country: string;
//   // timezone: string;

//   //model starting here 

//   airportId: number;
//   airportCode: string;
//   icaoCode?: string | null;

//   airportName: string;
//   city: string;
//   state: string;
//   country: string;

//   latitude: number;
//   longitude: number;

//   timezone: string;

//   isActive: boolean;

//   createdAt: string;
//   updatedAt: string;

//   totalRecords: number;
// }

// Flight interface for reference
// export interface Flight {
//   flightId: number;
//   flightNumber: string;
//   departureAirportId: number;
//   arrivalAirportId: number;
//   aircraftId: number;
//   departureDateTime: string;
//   arrivalDateTime: string;
//   flightStatus: string;
//   // optionally add navigation properties if needed
//   // aircraft?: Aircraft;
// }

// Updated Airport interface
export interface Airport {
  airportId: number;
  airportCode: string;
  icaoCode?: string | null;

  airportName: string;
  city: string;
  state: string;
  country: string;

  latitude: number;
  longitude: number;
  regions: string;

  timezone: string;

  isActive: boolean;

  createdAt?: string | null;
  updatedAt?: string | null;

  // Flights
  departingFlights?: Flight[];  // optional, can be empty
  arrivingFlights?: Flight[];   // optional, can be empty

  totalRecords: number;
}
export interface AirportSearch {
  pageNumber?: number;
  pageSize?: number;
}