import { Aircraft } from "./aircraft.model";
import { Airport } from "./airport.model";

export interface FlightScheduleTemplate {
  // templateId: number;
  // templateName: string;

  // flightNumberPrefix: string;

  // routeId: number;
  // aircraftId?: number;

  // recurrenceType: string;
  // daysOfWeek: string;
  // dayOfMonth?: number;

  // startDate: string;
  // endDate?: string;

  // departureTime: string;
  // arrivalTime: string;

  // economyPrice?: number;
  // businessPrice?: number;
  // firstClassPrice?: number;

  // isActive: boolean;

  // routeCode: string;

  // originCode: string;
  // originCity: string;

  // destinationCode: string;
  // destinationCity: string;

  // registrationNumber: string;
  // aircraftType: string;
 templateId: number;
  templateName: string;
  flightNumberPrefix: string;

  isActive: boolean;
  startDate: string; // ISO Date
  endDate: string;

  departureTime: string; // HH:mm:ss
  arrivalTime: string;   // HH:mm:ss

  route: Route;
  aircraft: Aircraft;
  recurrence: Recurrence;

  pricings: FlightPrice[];
}
export interface CreateFlightScheduleTemplate {
  templateName: string;
  flightNumber: string;
  originCode: string;
  destinationCode: string;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  daysOfWeek: string[];
  aircraftType: string;
  validFrom: string;
  validTo: string;
  basePrice: number;
  currency: string;
}
export interface GenerateFlights { 
  templateId: number;
  startDate: string; 
  endDate: string; 
}
export interface ScheduleTemplatesResponse {
  templates: FlightScheduleTemplate[];
  totalCount: number; pageNumber: number; pageSize: number;
}

export interface Recurrence {
  recurrenceType: string;
  daysOfWeek?: string[];
  dayOfMonth?: number;
}

export interface SeatBreakdown {
  economy: number;
  business: number;
  first: number;
};
export interface PriceBreakdown {
  economy: number;
  business: number;
  first: number;
};
export interface FlightPrice {
  classType: string;
  flightId: number;
  price: number;
  flight: Flight;
}

// ─── FLIGHTS ──────────────────────────────────────────────────────────────────
export interface Flight {
  flightId: number;

  flightNumber: string;

  routeId: number;

  aircraftId: number;

  departureDateTime: string;

  arrivalDateTime: string;

  actualDepartureDateTime: string | null;

  actualArrivalDateTime: string | null;

  flightStatus: string;

  departureGate: string;

  arrivalGate: string;

  economyPrice: number;

  businessPrice: number;

  firstClassPrice: number;

  availableEconomySeats: number;

  availableBusinessSeats: number;

  availableFirstClassSeats: number;

  createdBy: string;

  createdAt: string;

  updatedAt: string;

  totalRecords: number;

  route: Route;

  aircraft: Aircraft;
}


export interface CreateFlight {
  flightNumber: string;
  aircraftId: number;
  originCode: string;
  destinationCode: string;
  departureDateTime: string;
  arrivalDateTime: string;
  basePrice: number;
  currency: string;
}
// export interface FlightStatusHistory {
//   flightId: number; status: string; reason: string;
// }
export interface FlightStatusHistory {
  // id: number; status: string; reason: string;
  // changedAt: string; changedByName: string;
  statusHistoryId: number;
  flightId: string;
  id: number;
  oldStatus?: string;   // previous status
  newStatus?: string;      // new status

  reason: string;
  changedAt: string;
  changedBy: User;
}
export interface AssignFlightCrew {
   flightId: number; 
   crewMembers: CrewMember[]; 
  }
// export interface CrewMember { 
//   employeeId: number; 
//   // role: string; 
//   // name: string; 
//   name: string;
//   role: string;
//   email?: string;
//   phone?: string;
// }
export interface CrewMember {
  flightCrewId: number;
  flightId: number;
  userId: number;
  assignedAt: string;
  users: User;
}
export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  roles: Role;
}
export interface Role {
  roleName: string;
}

// ─── FLIGHT SEARCH ────────────────────────────────────────────────────────────
export interface FlightSearch {
  originCode: string; 
  destinationCode: string; 
  departureDate: string;
  returnDate?: string; 
  passengers: number;
  cabinClass?: string; 
  tripType: 'oneWay' | 'roundTrip' | 'multiCity';
}

export interface FlightDetails extends Flight {
  airline: string;
  duration: string;
  stops: number;
  fares: Fare[];
}

export interface Fare {
  id: number;
  class: string;
  price: number;
  seatsAvailable: number;
}

export interface CalendarFares {
  originCode: string;
  destinationCode: string;
  month: number;
  year: number;
}

export interface SeatAvailability {
  seatNumber: string;
  cabinClass: string; 
  isAvailable: boolean; 
  price: number;
}

export interface AssignGate {
  flightId: number;
  gateNumber: string;
  terminal: string;
}
export interface ChangeGate {
  flightId: number;
  newGateNumber: string;
  reason: string;
}

export interface ReportFlightDelay {
  flightId: number;
  delayMinutes: number;
  reason: string;
  delayCode: string;
}
export interface DelayHistory {
  delayId: number;
  flightId: number;
  delayMinutes: number;
  reason: string;
  delayType: string;
  reportedAt: string;
  reportedBy: User; // add this
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
export interface CreateFlightNotification {
  flightId: number; 
  type: string; 
  message: string; 
  severity: string;
}
export interface FlightNotificationModel {
  // id: number; type: string; message: string; severity: string;
  // isResolved: boolean; createdAt: string;
  // resolvedAt?: string; resolvedByName?: string;
  notificationId: number;
  flightId: number;
  notificationType: string;
  severity: string;
  message: string;
  createdAt: string;
  isResolved: boolean;
  changedBy: User;
}

export interface FlightDashboardQuery {
  airportId?: number;
  date?: string;
  status?: string;
}
export interface Dashboard {
  totalFlights: number;
  onTimeFlights: number;
  delayedFlights: number;
  cancelledFlights: number;
  activeAlerts: number;
  recentFlights: Flight[];
}

export interface CreateRoute {
  originAirportId: number;
  destinationAirportId: number;
  distanceKm: number;
  estimatedDurationMinutes: number;
}
export interface Route {
  // routeId: number;

  //starting model here 
  routeId: number;       // ← ADD THIS (was missing)
  routeCode: string;
  originAirportId: number;
  destinationAirportId: number;
  distance: number;
  estimatedDuration: number;
  originAirport: Airport;
  destinationAirport: Airport;
  totalRecords: number;
  flights?: Flight[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: string[] | null;
}
export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export enum FlightStatus {
  Scheduled = 'Scheduled',
  Boarding = 'Boarding',
  InFlight = 'InFlight',
  Departed = 'Departed',
  Landed = 'Landed',
  Delayed = 'Delayed',
  Cancelled = 'Cancelled'
}

// ─── AIRCRAFT ─────────────────────────────────────────────────────────────────
// export interface Aircraft {
//   id: number; registrationNumber: string; model: string;
//   manufacturer: string; totalSeats: number; status: string;
//   yearManufactured: number; lastMaintenanceDate?: string;
// }
// export interface CreateAircraft {
//   registrationNumber: string; model: string; manufacturer: string;
//   totalSeats: number; yearManufactured: number;
// }
// export interface UpdateAircraftStatus { aircraftId: number; status: string; reason?: string; }

// // ─── AIRPORTS ─────────────────────────────────────────────────────────────────
// export interface Airport {
//   id: number; code: string; name: string;
//   city: string; country: string; timezone: string; isActive: boolean;
// }
// export interface CreateAirport {
//   code: string; name: string; city: string; country: string; timezone: string;
// }