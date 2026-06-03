import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponse, PagedResult } from '../../../shared/models/booking.model';
import { Flight } from '../../../shared/models/flight.model';
import { Airport } from '../../../shared/models/airport.model';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly baseUrl = environment.apiUrl;
  selectedFlight: any = null;
  allFlights: any[] = [];
  searchFormData: any = null;
  passengerList: any[] = [];
  passengerDetails: any = {};
  bookingData: any = {
    passengers: []
  };

  passengers: any = {
    adult: 1,
    children: 0,
    infant: 0
  };

  seatExtrasData: any = {
  seats: {},
  baggageQty: 0,
  addons: {}
};

  constructor(private http: HttpClient) {}

    // ✅ merge helper
  setBookingData(data: any) {
    this.bookingData = {
      ...this.bookingData,
      ...data
    };
  }

  getBookingData() {
    return this.bookingData;
  }

  searchflights(payload: any) : Observable<PagedResult<Flight>> {
    const url = `${this.baseUrl}/api/flights/searchFlight`;
    return this.http.post<ApiResponse<PagedResult<Flight>>>(url, payload).pipe(
      map(res => res.data)
    );
  }
  getAirports(search: string = '', pageNumber: number = 1, pageSize: number = 6): Observable<PagedResult<Airport>> {
    const url = `${this.baseUrl}/api/Airports/getAllAirports`;
    let params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);
    if (search && search.trim().length > 0) {
      params = params.set('search', search.trim());
    }
    return this.http.get<ApiResponse<PagedResult<Airport>>>(url, { params })
      .pipe(map(res => res.data));
  }
}

// getAirports(pageNumber: number = 1, pageSize: number = 6) : Observable<PagedResult<Airport>> {
//     const url = `${this.baseUrl}/api/Airports/getAllAirports`;

//     const params = new HttpParams()
//     .set('pageNumber', pageNumber)
//     .set('pageSize', pageSize);
//     return this.http.get<ApiResponse<PagedResult<Airport>>>(url, { params }).pipe(
//       map(res => res.data)
//     );
//   }
