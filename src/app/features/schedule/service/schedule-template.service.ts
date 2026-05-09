import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponse, FlightScheduleTemplate, PagedResult } from '../../../shared/models/flight.model';

@Injectable({
  providedIn: 'root',
})
export class ScheduleTemplateService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // getScheduleTempate(): Observable<FlightScheduleTemplate[]>{
  //   const url = `${this.baseUrl}/api/schedule-templates`;
  //     return this.http.get<ApiResponse<FlightScheduleTemplate[]>>(url).pipe(
  //       map(res => res.data) 
  //     );
  // }
  getScheduleTemplates(): Observable<PagedResult<FlightScheduleTemplate>> {
  const url = `${this.baseUrl}/api/schedule-templates`;

  return this.http
    .get<any>(url)
    .pipe(
      map(res => {
        return {
          items: res.data,
          totalCount: res.totalRecords,
          pageNumber: res.pageNumber,
          pageSize: res.pageSize,
          totalPages: Math.ceil(res.totalRecords / res.pageSize)
        } as PagedResult<FlightScheduleTemplate>;
      })
    );
  }
  
}
