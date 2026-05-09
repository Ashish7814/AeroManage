import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    //done
    {
        path: 'auth',
        loadChildren: () => import('./features/auth/auth-module').then(m => m.AuthModule),
        title: 'Auth — AeroManage',
    },

    //done
    {
        path: 'flights',
        loadChildren: () => import('./features/flights/flights-module').then(m => m.FlightsModule),
        title: 'Auth — AeroManage',
    },

    //done
    {
        path: 'schedule',
        loadChildren: () => import('./features/schedule/schedule-module').then(m => m.ScheduleModule),
        title: 'Schedule Template — AeroManage',
    },

    //done
     {
        path: 'aircrafts',
        loadChildren: () => import('./features/aircraft/aircraft-module').then(m => m.AircraftModule),
        title: 'Aircraft — AeroManage',
    },

    //done
    {
        path: 'airport',
        loadChildren: () => import('./features/airports/airports-module').then(m => m.AirportsModule),
        title: 'Airports — AeroManage',
    },
    {
        path: 'manager',
        loadChildren: () => import('./layouts/staff-layout/staff-layout-module').then(m => m.StaffLayoutModule),
        title: 'Airports — AeroManage',
    },
    {
        path: 'booking',
        loadChildren: () => import('./features/booking/booking-module').then(m => m.BookingModule),
        title: 'Booking — AeroManage',
    }
    
//     { path: '', redirectTo: '/auth', pathMatch: 'full' },

//   {
//     path: 'auth',
//     loadComponent: () => import('./features/auth/auth-module').then(m => m.AuthModule)
//   },

//   {
//     path: 'admin',
//     // loadComponent: () => import('./layout/admin-layout.component').then(m => m.AdminLayoutComponent),
//     canActivate: [authGuard],
//     children: [
//       { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
//       {
//         // path: 'dashboard',
//         // loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
//       },
//       {
//         path: 'flights',
//         loadComponent: () => import('./features/flight-management/flight-management-module').then(m => m.FlightManagementModule)
//       },
//       {
//         // path: 'schedule-templates',
//         // loadComponent: () => import('./features/schedule-templates/schedule-templates.component').then(m => m.ScheduleTemplatesComponent)
//       },
//       {
//         // path: 'aircraft',
//         // loadComponent: () => import('./features/aircraft/aircraft.component').then(m => m.AircraftComponent)
//       },
//       {
//         // path: 'airports',
//         // loadComponent: () => import('./features/airports/airports.component').then(m => m.AirportsComponent)
//       }
//     ]
//   },

//   {
//     path: 'search',
//     loadComponent: () => import('./features/flight-search/flight-search.component').then(m => m.FlightSearchComponent)
//   },
//   {
//     path: 'flight/:id',
//     loadComponent: () => import('./features/flight-details/flight-details.component').then(m => m.FlightDetailsComponent)
//   },

//   { path: '**', redirectTo: '/auth' }
];
