export interface CreateWeatherAlert {
  airportId: number;
  type: string;
  severity: string;
  description: string;
  validFrom: string;
  validTo: string;
}
export interface WeatherAlert {
  id: number;
  type: string;
  severity: string;
  description: string;
  validFrom: string;
  validTo: string;
  isActive: boolean;
}