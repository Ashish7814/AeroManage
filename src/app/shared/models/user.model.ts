// export interface User {
//      id: string;
//   name: string;
//   email: string;
//   token: string;
//   role: 'ADMIN' | 'USER' | 'MANAGER' | 'Reservation Agent' | 'Check-in Staff' | 'Crew' | 'Ground Staff' | 'Maintenance Staff' | 'Finance Officer' | 'Security Personnel' | 'Catering Staff' | 'Baggage Handler' | 'Flight Attendant' | 'Pilot' | 'HR Manager' | 'IT Support' | 'Customer Service Representative' | 'Marketing Specialist' | 'Sales Representative' | 'Legal Advisor' | 'Compliance Officer' | 'Training Coordinator' | 'Operations Manager' | 'Fleet Manager' | 'Safety Officer' | 'Environmental Officer';
// }

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: User;
}

export interface User {
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  roleName: string;
  isEmailVerified: boolean;
}

export interface ResetPassword {
  token: string;
  newPassword: string;
}
export interface Login {
  email: string;
  password: string;
}
// export interface AuthResponse {
//   token: string;
//   role: string;
//   userId: number;
//   name: string;
// }