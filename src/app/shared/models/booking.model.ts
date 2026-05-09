// ==================== FLIGHT SEARCH MODELS ====================

export interface FlightSearchRequest {
  tripType: 'OneWay' | 'RoundTrip' | 'MultiCity';
  originAirportId?: number;
  destinationAirportId?: number;
  departureDate?: string;
  returnDate?: string;
  segments?: FlightSegment[];
  passengerCount: number;
  seatClass: 'Economy' | 'Business' | 'FirstClass';
  filters?: FlightFilters;
  pageNumber: number;
  pageSize: number;
}

export interface FlightSegment {
  originAirportId: number;
  destinationAirportId: number;
  departureDate: string;
}

export interface FlightFilters {
  minPrice?: number;
  maxPrice?: number;
  maxDuration?: number;
  maxStops?: number;
  airlineIds?: number[];
  departureTimes?: string[];
  directFlightsOnly: boolean;
}

export interface FlightSearchResult {
  flightId: number;
  flightNumber: string;
  departureDateTime: string;
  arrivalDateTime: string;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  aircraftModel: string;
  price: number;
  availableSeats: number;
  stops: number;
  duration: number;
}

export interface FlightDetails {
  flightId: number;
  flightNumber: string;
  departureDateTime: string;
  arrivalDateTime: string;
  duration: number;
  origin: AirportInfo;
  destination: AirportInfo;
  aircraft: AircraftInfo;
  flightStatus: string;
  seatAvailability: SeatAvailability;
  pricing: PricingBreakdown;
  layovers: RouteLayover[];
}

export interface AirportInfo {
  airportId: number;
  code: string;
  name: string;
  city: string;
  country: string;
  terminal: string;
}

export interface AircraftInfo {
  aircraftId: number;
  model: string;
  manufacturer: string;
  totalSeats: number;
  seatsByClass: Record<string, number>;
}

export interface SeatAvailability {
  seatClass: string;
  economyAvailable: number;
  businessAvailable: number;
  firstClassAvailable: number;
  totalAvailable: number;
  availableSeats: number;
}

export interface RouteLayover {
  layoverId: number;
  routeId: number;
  airportId: number;
  layoverSequence: number;
  minimumLayoverMinutes: number;
  maximumLayoverMinutes: number;
  airportCode: string;
  airportName: string;
  city: string;
  country: string;
}

export interface CalendarFaresRequest {
  originAirportId: number;
  destinationAirportId: number;
  startDate: string;
  endDate: string;
  seatClass: string;
}

export interface CalendarFareResult {
  routeId: number;
  flightDate: string;
  seatClass: string;
  minPrice: number;
  availableFlights: number;
  lastUpdated: string;
}

// ==================== BOOKING MODELS ====================

export interface CreateBookingRequest {
  flightIds: number[];
  passengers: PassengerDetails[];
  contactEmail: string;
  contactPhone: string;
  promoCode?: string;
  specialRequests?: string;
  userId?: number;
}

export interface PassengerDetails {
  passengerId?: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  passengerType: 'Adult' | 'Child' | 'Infant';
  seatClass: string;
  passportNumber?: string;
  passportExpiry?: string;
  email?: string;
  phone?: string;
  frequentFlyerNumber?: string;
  bookingAddons?: BookingAddons;
  mealPreference?: MealPreference;
  specialAssistance?: SpecialAssistance;
}

export interface BookingAddons {
  passengerId: number;
  extraBaggage: number;
  travelInsurance: boolean;
  priorityBoarding: boolean;
  loungeAccess: boolean;
  otherServices?: string[];
}

export interface MealPreference {
  passengerId: number;
  mealType: string;
  specialInstructions?: string;
}

export interface SpecialAssistance {
  passengerId: number;
  assistanceTypes: string[];
  details?: string;
}

export interface Booking {
  bookingId: number;
  bookingReference: string;
  flightIds: number[];
  promoCode?: string;
  pnr: string;
  userId?: number;
  bookingStatus: BookingStatus;
  totalAmount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  bookingDate: string;
  contactEmail: string;
  contactPhone: string;
  specialRequests?: string;
  passengerCount: number;
  flightCount: number;
  flights: BookingFlight[];
  passengers: BookingPassenger[];
}

export interface BookingFlight {
  bookingFlightId: number;
  bookingId: number;
  flightId: number;
  flightNumber: string;
  flightSegment: number;
  departureDateTime: string;
  arrivalDateTime: string;
  originCode: string;
  destinationCode: string;
}

export interface BookingPassenger {
  bookingPassengerId: number;
  bookingId: number;
  passengerId: number;
  firstName: string;
  lastName: string;
  passengerType: string;
  seatClass: string;
  seatNumber: string;
  ticketNumber: string;
  mealPreference: string;
  specialAssistance: string;
  extraBaggage: number;
  travelInsurance: number;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  passportNumber: string;
  passportExpiry?: string;
  email: string;
  phone: string;
  frequentFlyerNumber: string;
}

export interface BookingSummary {
  bookingId: number;
  bookingReference: string;
  pnr: string;
  bookingStatus: string;
  totalAmount: number;
  currency: string;
  paymentStatus: string;
  bookingDate: string; // ISO string from DateTime
  contactEmail: string;
  passengerCount: number;
  flightCount: number;
  flights: FlightSummary[];
  pricing: BookingPricing;
  paymentInfo: PaymentStatusInfo;
}

export interface FlightSummary {
  flightId: number;
  flightNumber: string;
  departureDateTime: string;    // ISO string
  arrivalDateTime: string;      // ISO string
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  destinationCountry: string;
  status: string;
}

export interface BookingPricing {
  pricingId: number;
  bookingId: number;
  basePrice: number;
  taxAmount: number;
  serviceFee: number;
  baggageFee: number;
  seatSelectionFee: number;
  insuranceFee: number;
  discountAmount: number;
  promoCode: string;
  totalAmount: number;
  currency: string;
}

export interface PaymentStatusInfo {
  paymentStatus: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentDate?: string; // nullable DateTime → optional string
  transactionId: string;
}

// export interface BookingSummary {
//   bookingId: number;
//   bookingReference: string;
//   pnr: string;
//   bookingStatus: string;
//   totalAmount: number;
//   currency: string;
//   paymentStatus: string;
//   bookingDate: string;
//   contactEmail: string;
//   passengerCount: number;
//   flightCount: number;
//   flights: FlightSummary[];
//   pricing: BookingPricing;
//   paymentInfo: PaymentStatusInfo;
// }

// export interface FlightSummary {
//   flightId: number;
//   flightNumber: string;
//   departureDateTime: string;
//   arrivalDateTime: string;
//   originCode: string;
//   originCity: string;
//   destinationCode: string;
//   destinationCity: string;
//   destinationCountry: string;
//   status: string;
// }

// export interface BookingPricing {
//   pricingId: number;
//   bookingId: number;
//   basePrice: number;
//   taxAmount: number;
//   serviceFee: number;
//   baggageFee: number;
//   seatSelectionFee: number;
//   insuranceFee: number;
//   discountAmount: number;
//   promoCode: string | null;
//   totalAmount: number;
//   currency: string;
// }

// export interface PaymentStatusInfo {
//   paymentStatus: string;
//   amount: number;
//   currency: string;
//   paymentMethod: string;
//   paymentDate?: string;
//   transactionId: string;
// }


// ==================== SEAT MODELS ====================

export interface Seat {
  seatId: number;
  aircraftId: number;
  seatNumber: string;
  seatClass: 'Economy' | 'Business' | 'FirstClass';
  seatType: string;
  isAvailable: boolean;
  isExitRow: boolean;
  extraLegroom: boolean;
  price: number;
  isSelected?: boolean;
  isReserved?: boolean;
}

export interface SeatMap {
  flightId: number;
  seatdto: Seat[];
}

export interface SeatSelection {
  passengerId: number;
  flightId: number;
  seatNumber: string;
}

export interface ReserveSeat {
  flightId: number;
  seatId: number;
  bookingPassengerId: number;
}

// ==================== PAYMENT MODELS ====================

export interface CreatePayment {
  bookingId: number;
  amount: number;
  email?: string;
  contactName?: string;
  phoneNumber?: string;
  currency: string;
  paymentMethodId: string;
  paymentMethods?: string[];
  saveCard: boolean;
}

export interface PaymentResult {
  success: boolean;
  paymentIntentId: string;
  paymentStatus: string;
  clientSecret: string;
  message: string;
}

export interface PaymentInfo {
  paymentId: number;
  bookingId: number;
  paymentReference: string;
  paymentIntentId: string;
  paymentMethodId: string;
  amount: number;
  currency: string;
  paymentStatus: string;
  paymentMethod: string;
  cardBrand: string;
  cardLast4: string;
  paymentDate?: string;
  refundAmount?: number;
  refundDate?: string;
}

export interface ConfirmPayment {
  bookingId: number;
  paymentIntentId: string;
  transactionId?: string;
}

export interface RefundRequest {
  partialRefundAmount?: number;
  paymentId: number;
  refundReason: string;
  bankAccountNumber?: string;
  bankName?: string;
  requestedBy: number;
}

export interface RefundResult {
  success: boolean;
  refundAmount: number;
  cancellationFee: number;
  refundStatus: string;
  refundReference: string;
  processingDays: number;
}

// ==================== TICKET MODELS ====================

export interface PNRDetails {
  pnr: string;
  bookingReference: string;
  booking: Booking;
  passengers: PassengerTicket[];
  flights: FlightDetails[];
}

export interface PassengerTicket {
  bookingPassengerId: number;
  ticketNumber: string;
  passenger: PassengerInfo;
  seatNumber: string;
  seatClass: string;
  boardingPass: string;
  qrCode: string;
}

export interface PassengerInfo {
  passengerId: number;
  userId?: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  passportNumber: string;
  passportExpiry?: string;
  email: string;
  phone: string;
  frequentFlyerNumber: string;
}

export interface ETicket {
  ticketNumber: string;
  bookingReference: string;
  pnr: string;
  passenger: PassengerInfo;
  flight: FlightDetails;
  qrCode: string;
}

export interface PrintableTicket {
  booking: Booking;
  passengers: PassengerTicket[];
  flights: FlightDetails[];
  qrCode: string;
  barcode: string;
}

// ==================== BOOKING HISTORY MODELS ====================

export interface BookingHistoryResponse {
  bookings: BookingHistory[];
  totalCount: number;
}

export interface BookingHistory {
  bookingId: number;
  bookingReference: string;
  pnr: string;
  bookingStatus: string;
  bookingDate: string;          // ISO string
  travelDate?: string;          // ISO string or undefined
  passengerCount: number;
  flightCount: number;
  totalAmount: number;
  currency: string;
  flights: FlightSummary[];
  passengers: PassengerSummary[];
  paymentStatus: string;
  lastModified?: string;        // ISO string or undefined
}

export interface PassengerSummary {
  firstName: string;
  lastName: string;
  passengerType: string;
  seatNumber: string;
  ticketNumber: string;
}

export interface BookingHistoryFilter {
  userId?: number;
  bookingReference?: string;
  pnr?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  page: number;
  pageSize: number;
}

// ==================== DASHBOARD MODELS ====================

export interface BookingStatistics {
  totalBookings: number;
  activeBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  totalRevenue: number;
  averageBookingValue: number;
  totalPassengers: number;
  bookingsByStatus: Record<string, number>;
  bookingsByMonth: Record<string, number>;
}

// ==================== PRICING MODELS ====================

export interface PricingCalculationRequest {
  flightIds: number[];
  passengers: PassengerPricing[];
  extraBaggageCount: number;
  travelInsurance: boolean;
  promoCode?: string;
}

export interface PassengerPricing {
  passengerNumber: number;
  passengerType: string;
  seatClass: string;
  basePrice: number;
  discountApplied: number;
  finalPrice: number;
  extraBaggage: number;
  travelInsurance: boolean;
}

export interface PricingCalculationResponse {
  basePrice: number;
  taxAmount: number;
  serviceFee: number;
  baggageFee: number;
  seatSelectionFee: number;
  insuranceFee: number;
  subtotal: number;
  discountAmount: number;
  promoCode?: string;
  totalAmount: number;
  currency: string;
  breakdown: PricingBreakdown;
}

export interface PricingBreakdown {
  flightPrices: FlightPrice[];
  passengerPrices: PassengerPrice[];
  fees: FeeLineItem[];
}

export interface FlightPrice {
  flightId: number;
  flightNumber: string;
  route: string;
  basePrice: number;
  economyPrice: number;
  businessPrice: number;
  firstClassPrice: number;
}

export interface PassengerPrice {
  passengerNumber: number;
  passengerType: string;
  seatClass: string;
  basePrice: number;
  discountApplied: number;
  finalPrice: number;
}

export interface FeeLineItem {
  name: string;
  description: string;
  amount: number;
}

// ==================== PROMO CODE MODELS ====================

export interface ValidatePromoCode {
  code: string;
  bookingAmount: number;
}

export interface PromoCodeResult {
  isValid: boolean;
  code: string;
  validationMessage: string;
  discountAmount: number;
  finalAmount: number;
}

export interface PromoCode {
  promoCodeId: number;
  code: string;
  discountType: string;
  discountValue: number;
  minimumAmount?: number;
  maximumDiscount?: number;
  usageLimit?: number;
  usageCount: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
}

// ==================== COMMON ====================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[]; // nullable in backend
}

export interface PagedResult<T> {
  data: T[];
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface CancelBookingRequest {
  cancellationReason: string;
  requestFullRefund: boolean;
  requestBy: number;
}

export interface UpdatePassengerDetails {
  passengerId: number;
  email?: string;
  phone?: string;
  passportNumber?: string;
  passportExpiry?: string;
}

export interface ChangeSeat {
  passengerId: number;
  flightId: number;
  newSeatNumber: string;
  changedBy: number;
}

export interface ChangeDate {
  flightId: number;
  newDepartureDate: string;
  reason?: string;
  changedBy: number;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed' | 'Expired';
export type PaymentStatus = 'Pending' | 'Processing' | 'Paid' | 'Failed' | 'Refunded' | 'PartiallyRefunded';

// ==================== BOOKING WIZARD STATE ====================
export interface BookingWizardState {
  step: number;
  tripType: string;
  selectedFlights: FlightSearchResult[];
  passengers: PassengerDetails[];
  contactEmail: string;
  contactPhone: string;
  specialRequests?: string;
  promoCode?: string;
  promoCodeResult?: PromoCodeResult;
  pricingResult?: PricingCalculationResponse;
  createdBooking?: Booking;
  paymentResult?: PaymentResult;
}

