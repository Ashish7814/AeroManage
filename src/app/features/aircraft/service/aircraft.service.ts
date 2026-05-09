import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { map, Observable } from 'rxjs';
import { Aircraft } from '../../../shared/models/aircraft.model';
import { ApiResponse, PagedResult } from '../../../shared/models/booking.model';

@Injectable({
  providedIn: 'root',
})
export class AircraftService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}
  
  getAircrafts(pageNumber: number = 1, pageSize: number = 6): Observable<PagedResult<Aircraft>> {
    const url = `${this.baseUrl}/api/Aircraft/getAllAircraft`;

    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<ApiResponse<any>>(url, { params }).pipe(
      map(res => res.data)
    );
  }
}
