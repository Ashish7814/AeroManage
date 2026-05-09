import { Flight } from "./flight.model";

export interface CreateAircraft {
  registrationNumber: string;
  model: string;
  manufacturer: string;
  totalSeats: number;
  economySeats: number;
  businessSeats: number;
  firstClassSeats: number;
  airlineId: number;
}
export interface MaintenanceRecord {
  maintenanceRecordId: number;
  datePerformed: string;      // ISO string
  performedBy: string;
  description: string;
  nextDueDate: string;        // ISO string
}

export interface Aircraft {
  aircraftId: number;
  registrationNumber: string;
  aircraftType: string;
  manufacturer: string;
  model: string;
  yearManufactured: number;
  economySeats: number;
  businessSeats: number;
  firstClassSeats: number;
  totalSeats: number;
  currentStatus: string;       // Available, InFlight, Maintenance, OutOfService
  lastMaintenanceDate: string; // ISO string
  nextMaintenanceDate: string; // ISO string
  isActive: boolean;
  currentLocation: string;
  createdAt: string;           // ISO string
  updatedAt: string;           // ISO string
  aircraftAge: number;
  totalRecords: number;
  flights?: Flight[];             // You can replace 'any' with a Flight interface if needed
  maintenanceRecords?: MaintenanceRecord[];
}
export interface UpdateAircraftStatus {
  aircraftId: number;
  status: string;
  reason: string;
}
export interface AircraftSearch {
  search?: string;
  status?: string;
  pageNumber?: number;
  pageSize?: number;
}