import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponse, CrewMember, DelayHistory, Flight, FlightNotificationModel, FlightStatusHistory } from '../../../shared/models/flight.model';

@Injectable({
  providedIn: 'root',
})
export class FlightService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // getFlights(): Observable<any> {
  //   return this.http.get(`${this.baseUrl}/api/flights/getFlights`);
  // }
 getFlights(): Observable<Flight[]> {
  const url = `${this.baseUrl}/api/flights/getFlights`; // full backend URL
  return this.http.get<ApiResponse<Flight[]>>(url).pipe(
    map(res => res.data) // unwrap the data from ApiResponse
  );
}

  createFlight(data:any): Observable<any> {
    return this.http.post(`${this.baseUrl}/flights/addFlight`, data);
  }

  updateFlightStatus(data:any): Observable<any> {
    return this.http.patch(`${this.baseUrl}/flights/updateFlightStatus/${data.flightId}`, data);
  }

  getFlightCrew(flightId: number): Observable<CrewMember[]> {
    return this.http.get<ApiResponse<CrewMember[]>>(`${this.baseUrl}/api/flights/${flightId}/crew`).pipe(
      map(res => res.data)
    );
  }

  getFlightStatus(flightId: number): Observable<FlightStatusHistory[]>{
    return this.http.get<ApiResponse<FlightStatusHistory[]>>(`${this.baseUrl}/api/flights/${flightId}/status-history`).pipe(
      map(res => res.data)
    );
  }

  getFlightNotification(flightId: number): Observable<FlightNotificationModel[]>{
    return this.http.get<ApiResponse<FlightNotificationModel[]>>(`${this.baseUrl}/api/flights/${flightId}/notifications`).pipe(
      map(res => res.data)
    );
  }

  getDelayReason(flightId: number): Observable<DelayHistory[]>{
    return this.http.get<ApiResponse<DelayHistory[]>>(`${this.baseUrl}/api/delay/${flightId}/delay-reasons`).pipe(
      map(res => res.data)
    );
  }
  
}
