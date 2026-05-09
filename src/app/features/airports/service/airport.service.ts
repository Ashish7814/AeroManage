import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponse, PagedResult } from '../../../shared/models/booking.model';
import { Airport } from '../../../shared/models/airport.model';

@Injectable({
  providedIn: 'root',
})
export class AirportService {
  
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAirports(pageNumber: number = 1, pageSize: number = 6) : Observable<PagedResult<Airport>> {
    const url = `${this.baseUrl}/api/Airports/getAllAirports`;

    const params = new HttpParams()
    .set('pageNumber', pageNumber)
    .set('pageSize', pageSize);
    return this.http.get<ApiResponse<PagedResult<Airport>>>(url, { params }).pipe(
      map(res => res.data)
    );
  }
  
}
