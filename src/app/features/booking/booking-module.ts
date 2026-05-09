import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookingRoutingModule } from './booking-routing-module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BookingRoutingModule
  ]
})
export class BookingModule { }





 /* :root {
    --ink: #0a0c10;
    --ink-2: #1e2230;
    --ink-3: #3a3f52;
    --fog: #f0f2f8;
    --fog-2: #e4e8f2;
    --white: #ffffff;
    --sky: #0057ff;
    --sky-light: #e8f0ff;
    --sky-dark: #003ccc;
    --amber: #f5a623;
    --amber-light: #fff8ec;
    --green: #00c07a;
    --green-light: #e6fff5;
    --red: #e53935;
    --red-light: #fff0f0;
    --radius: 14px;
    --radius-sm: 8px;
    --shadow: 0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04);
    --shadow-lg: 0 16px 48px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.06);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    /* background: var(--fog); *
    background: #f0f2f8;
    /* color: var(--ink); *
     color: #0a0c10;
    min-height: 100vh;
    font-size: 15px;
    line-height: 1.6;
  }

  /* ─── NAV ─── *
  nav {
    background: #1e2230;
    padding: 0 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 20px;
    color: white;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .logo-icon {
    width: 32px; height: 32px;
    background: var(--sky);
    border-radius: 8px;
    display: flex; 
    align-items: center; 
    justify-content: center;
    font-size: 16px;
  }
  nav .status-pill {
    background: rgba(0,87,255,0.2);
    color: #7ab3ff;
    font-size: 12px;
    font-weight: 500;
    padding: 4px 12px;
    border-radius: 100px;
    border: 1px solid rgba(0,87,255,0.3);
  }

  /* ─── LAYOUT ─── *
  .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

  /* ─── STEP HEADER ─── *
  .booking-header {
    background: #1e2230;
    padding: 36px 0 0;
    color: white;
  }
  .booking-header .container { display: flex; flex-direction: column; gap: 24px; }
  .booking-header h1 {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.5px;
  }
  
  .booking-header h1 span { color: #7ab3ff; }

  /* Progress steps *
  .steps {
    display: flex;
    align-items: center;
    gap: 0;
  }
  .step {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 20px;
    cursor: pointer;
    border-bottom: 3px solid transparent;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .step.active { border-bottom-color: var(--sky); }
  .step.done { border-bottom-color: var(--green); }
  .step-num {
    width: 26px; height: 26px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
    background: rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.5);
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .step.active .step-num { background: var(--sky); color: white; }
  .step.done .step-num { background: var(--green); color: white; }
  .step-label {
    font-size: 13px;
    font-weight: 500;
    color: rgba(255,255,255,0.5);
    transition: color 0.2s;
  }
  .step.active .step-label, .step.done .step-label { color: white; }
  .step-sep { width: 32px; height: 1px; background: rgba(255,255,255,0.12); flex-shrink: 0; }

  /* ─── MAIN CONTENT ─── *
  .main { padding: 32px 0 64px; }
  /* .grid-2 { display: grid; grid-template-columns: 1fr 380px; gap: 24px; align-items: start; } *
  .grid-2 {
    display: grid;
    grid-template-columns: 1fr;   /* default = full width *
    gap: 24px;
    align-items: start;
  }
  .grid-2.with-summary {
    grid-template-columns: 1fr 380px;  /* when summary visible *
  }

  /* ─── CARD ─── *
  .card {
    background: white;
    /* border-radius: var(--radius);
    box-shadow: var(--shadow); *
      border-radius: var(--radius);
    box-shadow: 0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04);
    overflow: visible;
  }
  .card-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--fog-2);
    display: flex; align-items: center; gap: 12px;
  }
  .card-header-icon {
    width: 36px; height: 36px;
    border-radius: 10px;
    background: var(--sky-light);
    color: var(--sky);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }
  .card-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
  }
  .card-header p { font-size: 12px; color: var(--ink-3); margin-top: 1px; }
  .card-body { padding: 24px; }

  /* ─── PANELS (step pages) ─── *
  .panel { display: none; }
  .panel.active { display: contents; }

  /* ─── FLIGHT SEARCH ─── *
  .trip-tabs {
    display: flex;
    gap: 4px;
    /* background: var(--fog); *
    background: #f0f2f8;
    padding: 4px;
    border-radius: var(--radius-sm);
    margin-bottom: 20px;
  }
  .trip-tab {
    flex: 1; padding: 8px;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    color: var(--ink-3);
    transition: all 0.18s;
    border: none; background: none;
  }
  .trip-tab.active { background: white; color: var(--ink); box-shadow: 0 2px 8px rgba(0,0,0,0.08); }

  .search-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
  .search-grid.cols-4 { grid-template-columns: 1fr 1fr 1fr 1fr; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ink-3);
  }
  .form-control {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--ink);
    background: white;
    transition: border-color 0.18s, box-shadow 0.18s;
    outline: none;
    appearance: none;
  }
  .form-control:focus { border-color: var(--sky); box-shadow: 0 0 0 3px rgba(0,87,255,0.1); }
  select.form-control { cursor: pointer; }

  /* Route input with swap *
  .route-group {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 0;
    align-items: end;
    margin-bottom: 16px;
  }
  .route-group .form-control { border-radius: var(--radius-sm) 0 0 var(--radius-sm); }
  .route-group .form-control:last-child { border-radius: 0 var(--radius-sm) var(--radius-sm) 0; border-left: none; }
  .swap-btn {
    width: 40px; height: 42px;
    background: var(--fog);
    border: 1.5px solid var(--fog-2);
    border-left: none; border-right: none;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: var(--ink-3);
    font-size: 16px;
    transition: all 0.18s;
    flex-shrink: 0;
  }
  .swap-btn:hover { background: var(--sky-light); color: var(--sky); }

  .error {
    color: #dc3545;   /* Bootstrap danger red *
    font-size: 12px;
    margin-top: 4px;
  }

/* Parent wrapper *
  .form-group.passenger-wrapper {
      position: relative;
      width: 100%;
      max-width: 820px; /* optional but helps alignment *
  }

  /* Input box *
  .form-group.passenger-wrapper .form-control {
      width: 100%;
      box-sizing: border-box; /* IMPORTANT: prevents misalignment *
      padding: 10px 12px;
      border: 1px solid #ccc;
      border-radius: 6px;
      background: #fff;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  .count-btn{
      width: 28px; height: 28px;
      border-radius: 50%;
      border: 1.5px solid var(--fog-2);
      background: white;
      cursor: pointer;
      font-size: 16px;
      display: flex; align-items: center; justify-content: center;
      color: var(--ink-3);
      transition: all 0.18s;
  }

  /* Dropdown *
  .traveller-dropdown {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      width: 100%;              /* match input width exactly *
      box-sizing: border-box;   /* IMPORTANT *
      
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      
      z-index: 9999;
      padding: 10px;
  }

  /* Fix row spacing consistency *
  .passenger-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 6px;
  }

  /* Better counter alignment *
  .counter {
      display: flex;
      align-items: center;
      gap: 8px;
  }

  .continue-wrapper {
    position: fixed;
    bottom: 20px;
    right: 20px;   /* 👈 LEFT SIDE *
    z-index: 1000;
  }

  .flight-card.selected {
    border: 2px solid #007bff;
    border-radius: 8px;
    background: #f0f8ff;
  }

  .continue-wrapper .btn {
    padding: 12px 20px;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
    

  /* ─── FLIGHT RESULTS ─── *
  .flight-card {
    /* border: 1.5px solid var(--fog-2); *
    border: 1.5px solid #e4e8f2;
    /* border-radius: var(--radius-sm); *
    border-radius: 8px;
    padding: 18px 20px;
    margin-bottom: 12px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: visible;
  }
  /* .flight-card:hover { border-color: var(--sky); box-shadow: 0 4px 16px rgba(0,87,255,0.1); } *
  .flight-card:hover {
    border-color: #0057ff;
    box-shadow: 0 4px 16px rgba(0,87,255,0.1); 
  }
  /* .flight-card.selected { border-color: var(--sky); background: var(--sky-light); } *
  .flight-card.selected {
    border-color: #0057ff; 
    background: #e8f0ff; 
  }
  .flight-card.selected::before {
    /* content: '✓';
    position: absolute; top: 10px; right: 12px;
    width: 22px; height: 22px;
    background: var(--sky);
    color: white;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 700; *
     content: '✓';
    position: absolute;
    top: 10px;
    right: 12px;
    width: 26px;
    height: 26px;
    background: #0057ff;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: bold;

    z-index: 10;              /* 🔥 ADD THIS *
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }

  .flight-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .airline-info { display: flex; align-items: center; gap: 8px; }
  .airline-badge {
    width: 36px; height: 36px;
    border-radius: 8px;
    background: var(--ink);
    color: white;
    font-size: 10px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    letter-spacing: 0.5px;
  }
  .airline-name { font-size: 12px; color: var(--ink-3); }
  .flight-num { font-size: 14px; font-weight: 700; }

  .route-display {
    display: flex; align-items: center; gap: 12px;
    flex: 1; justify-content: center;
  }
  .airport-col { text-align: center; }
  .time { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; }
  .iata { font-size: 11px; font-weight: 700; color: var(--ink-3); letter-spacing: 0.5px; }
  .duration-line {
    flex: 1; display: flex; align-items: center; gap: 6px;
    flex-direction: column;
  }
  .duration-bar {
    width: 100%; display: flex; align-items: center; gap: 4px;
  }
  .bar-line { flex: 1; height: 1px; background: var(--fog-2); }
  .plane-icon { color: var(--sky); font-size: 24px; }
  .duration-text { font-size: 21px; color: var(--ink-3); font-weight: 500; }
  .stops-badge {
    font-size: 20px; font-weight: 700;
    background: var(--amber-light);
    color: #c07000;
    padding: 2px 6px;
    border-radius: 4px;
  }
  .stops-badge.direct { background: var(--green-light); color: #007a4d; }

  .price-col { text-align: right; }
  .price { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: var(--sky); }
  .price-label { font-size: 11px; color: var(--ink-3); }

  /* ─── PASSENGER FORM ─── *
  .passenger-block {
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    margin-bottom: 16px;
    overflow: hidden;
  }
  .passenger-header {
    padding: 14px 18px;
    background: var(--fog);
    display: flex; align-items: center; gap: 10px;
    font-weight: 600; font-size: 14px;
  }
  .pax-icon {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: var(--sky);
    color: white;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
    flex-shrink: 0;
  }
  .passenger-fields { padding: 18px; }
  .form-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 14px; }
  .form-row.cols-2 { grid-template-columns: 1fr 1fr; }

  /* ─── ADDONS ─── *
  .addon-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .addon-card {
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    padding: 16px;
    cursor: pointer;
    transition: all 0.18s;
    user-select: none;
  }
  .addon-card:hover { border-color: var(--sky); }
  .addon-card.active { border-color: var(--sky); background: var(--sky-light); }
  .addon-card input { display: none; }
  .addon-icon { font-size: 24px; margin-bottom: 8px; }
  .addon-name { font-weight: 600; font-size: 14px; margin-bottom: 2px; }
  .addon-price { color: var(--sky); font-weight: 700; font-size: 13px; }
  .addon-desc { font-size: 12px; color: var(--ink-3); margin-top: 4px; }

  .baggage-control {
    display: flex; align-items: center; gap: 12px;
    margin-top: 8px;
  }
  .qty-btn {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 1.5px solid var(--fog-2);
    background: white;
    cursor: pointer;
    font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    color: var(--ink-3);
    transition: all 0.18s;
  }
  .qty-btn:hover { border-color: var(--sky); color: var(--sky); }
  .qty-val { font-weight: 700; font-size: 16px; min-width: 20px; text-align: center; }

  /* ─── SEAT MAP ─── *
  .seat-legend {
    display: flex; gap: 16px; margin-bottom: 16px;
    flex-wrap: wrap;
  }
  .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; }
  .legend-dot {
    width: 14px; height: 14px;
    border-radius: 3px;
  }

  .seat-grid {
    display: grid;
    grid-template-columns: 20px repeat(3, 36px) 20px repeat(3, 36px);
    gap: 4px;
    margin: 0 auto;
    max-width: 380px;
    justify-content: center;
  }
  .seat-cell {
    width: 36px; height: 36px;
    border-radius: 6px 6px 4px 4px;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700;
    cursor: pointer;
    transition: all 0.15s;
    position: relative;
  }
  .seat-cell.available { background: var(--fog-2); color: var(--ink-3); border: 1.5px solid transparent; }
  .seat-cell.available:hover { background: var(--sky-light); border-color: var(--sky); color: var(--sky); }
  .seat-cell.occupied { background: var(--ink-3); color: white; cursor: not-allowed; }
  .seat-cell.selected { background: var(--sky); color: white; border: 1.5px solid var(--sky-dark); }
  .seat-cell.exit { background: var(--amber-light); color: #c07000; }
  .seat-cell.first { background: #f0e8ff; color: #7c3aed; border-radius: 8px 8px 4px 4px; }
  .seat-cell.business { background: #fff0e8; color: #c45c00; }
  .seat-row-label {
    width: 20px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; color: var(--ink-3); font-weight: 600;
  }
  .aisle-gap { width: 20px; }

  /* ─── PAYMENT ─── *
  .payment-methods {
    display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
    margin-bottom: 20px;
  }
  .pay-method {
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    padding: 14px 16px;
    cursor: pointer;
    display: flex; align-items: center; gap: 10px;
    transition: all 0.18s;
    font-weight: 500; font-size: 14px;
  }
  .pay-method:hover { border-color: var(--sky); }
  .pay-method.active { border-color: var(--sky); background: var(--sky-light); }
  .pay-method-icon { font-size: 22px; }

  .card-input-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  /* ─── ORDER SUMMARY ─── *
  .summary-card { position: sticky; top: 80px; }
  .summary-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--fog);
    font-size: 14px;
  }
  .summary-row:last-child { border-bottom: none; }
  .summary-row.total {
    font-weight: 800;
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    padding-top: 14px;
    border-top: 2px solid var(--fog-2);
    border-bottom: none;
    margin-top: 4px;
  }
  .summary-row .label { color: var(--ink-3); }
  .summary-row .value { font-weight: 600; }
  .summary-row.total .value { color: var(--sky); }
  .discount-row .value { color: var(--green); }

  .flight-summary-pill {
    background: var(--fog);
    border-radius: var(--radius-sm);
    padding: 12px 14px;
    margin-bottom: 12px;
    font-size: 13px;
  }
  .flight-summary-pill .route {
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    margin-bottom: 4px;
  }
  .flight-summary-pill .meta { color: var(--ink-3); font-size: 12px; }

  /* ─── PROMO ─── *
  .promo-row { display: flex; gap: 8px; margin-top: 12px; }
  .promo-input { flex: 1; }
  .btn-promo {
    padding: 10px 16px;
    background: var(--ink);
    color: white;
    border: none;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.18s;
  }
  .btn-promo:hover { background: var(--ink-2); }

  /* ─── BUTTONS ─── *
  .btn-row { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; }
  .btn {
    padding: 11px 24px;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.18s;
    border: none;
    display: inline-flex; align-items: center; gap: 6px;
  }
  /* .btn-primary { background: var(--sky); color: rgb(255, 255, 255); } *
  .btn-primary { background: #0057ff; color: rgb(255, 255, 255); }
  /* .btn-primary:hover { background: var(--sky-dark); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,87,255,0.3); } *
  .btn-primary:hover { background: #003ccc; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,87,255,0.3); }
  .btn-secondary { background: var(--fog); color: var(--ink); border: 1.5px solid var(--fog-2); }
  .btn-secondary:hover { background: var(--fog-2); }
  .btn-danger { background: var(--red-light); color: var(--red); }
  .btn-danger:hover { background: var(--red); color: white; }
  .btn-lg { padding: 14px 32px; font-size: 15px; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }

  /* ─── CONFIRMATION ─── *
  .confirm-hero {
    text-align: center;
    padding: 48px 24px;
  }
  .confirm-icon {
    width: 80px; height: 80px;
    border-radius: 50%;
    background: var(--green);
    color: white;
    font-size: 36px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px;
    animation: popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes popIn {
    from { transform: scale(0); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  .confirm-hero h2 {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    margin-bottom: 8px;
  }
  .confirm-hero p { color: var(--ink-3); max-width: 400px; margin: 0 auto; }
  .pnr-display {
    background: var(--ink);
    color: white;
    border-radius: var(--radius);
    padding: 20px 28px;
    text-align: center;
    margin: 24px 0;
  }
  .pnr-label { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,0.5); margin-bottom: 8px; }
  .pnr-code {
    font-family: 'Syne', sans-serif;
    font-size: 32px;
    font-weight: 800;
    letter-spacing: 6px;
    color: var(--amber);
  }
  .confirm-details {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
    margin: 20px 0;
  }
  .confirm-detail-item {
    background: var(--fog);
    border-radius: var(--radius-sm);
    padding: 14px;
    text-align: center;
  }
  .confirm-detail-item .d-label { font-size: 11px; color: var(--ink-3); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
  .confirm-detail-item .d-val { font-weight: 700; font-size: 15px; }

  /* ─── ALERT ─── *
  .alert {
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    display: flex; align-items: center; gap: 8px;
    margin-bottom: 16px;
  }
  .alert-info { background: var(--sky-light); color: var(--sky-dark); }
  .alert-warning { background: var(--amber-light); color: #7a4600; }

  /* ─── BADGE ─── *
  .badge {
    display: inline-flex; align-items: center;
    padding: 2px 8px;
    border-radius: 100px;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.3px;
  }
  .badge-green { background: var(--green-light); color: #007a4d; }
  .badge-blue { background: var(--sky-light); color: var(--sky-dark); }
  .badge-amber { background: var(--amber-light); color: #7a4600; }

  /* ─── MY BOOKINGS ─── *
  .my-bookings-tab {
    display: none;
    grid-column: 1 / -1;
  }
  .booking-history-row {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 20px;
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    margin-bottom: 10px;
    cursor: pointer;
    transition: all 0.18s;
  }
  .booking-history-row:hover { border-color: var(--sky); box-shadow: 0 2px 8px rgba(0,87,255,0.08); }
  .bh-icon { font-size: 24px; flex-shrink: 0; }
  .bh-route { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; }
  .bh-meta { font-size: 12px; color: var(--ink-3); }
  .bh-right { margin-left: auto; text-align: right; }
  .bh-amount { font-weight: 700; font-size: 16px; }
  .bh-status { font-size: 12px; }

  /* animations *
  .fade-in { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  /* Loading pulse *
  .skeleton { background: linear-gradient(90deg, var(--fog) 25%, var(--fog-2) 50%, var(--fog) 75%); background-size: 200% 100%; animation: shimmer 1.2s infinite; border-radius: 6px; }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

  /* section divider *
  .section-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0;
  }
  .section-divider span { font-size: 11px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: var(--ink-3); white-space: nowrap; }
  .section-divider::before, .section-divider::after { content: ''; flex: 1; height: 1px; background: var(--fog-2); }

  /* tabs in card *
  .tab-bar { display: flex; border-bottom: 1.5px solid var(--fog-2); margin-bottom: 20px; }
  .tab-item {
    padding: 10px 18px;
    font-size: 13px; font-weight: 600;
    color: var(--ink-3);
    cursor: pointer;
    border-bottom: 2.5px solid transparent;
    margin-bottom: -1.5px;
    transition: all 0.18s;
  }
  .tab-item.active { color: var(--sky); border-bottom-color: var(--sky); }

  /* manage booking *
  .manage-action-card {
    border: 1.5px solid var(--fog-2);
    border-radius: var(--radius-sm);
    padding: 18px;
    cursor: pointer;
    transition: all 0.18s;
    display: flex; align-items: flex-start; gap: 14px;
  }
  .manage-action-card:hover { border-color: var(--sky); box-shadow: 0 2px 8px rgba(0,87,255,0.1); }
  .mac-icon { font-size: 28px; flex-shrink: 0; }
  .mac-title { font-weight: 700; font-size: 14px; margin-bottom: 2px; }
  .mac-desc { font-size: 12px; color: var(--ink-3); }

  /* Top action bar *
  .top-bar {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 0;
    margin-bottom: 4px;
  }
  .top-bar h2 {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.3px;
    flex: 1;
  }

  @media (max-width: 900px) {
    .grid-2 { grid-template-columns: 1fr; }
    .summary-card { position: static; }
    .seat-grid { grid-template-columns: 20px repeat(3, 32px) 16px repeat(3, 32px); }
    .confirm-details { grid-template-columns: 1fr 1fr; }
    .form-row { grid-template-columns: 1fr 1fr; }
    .search-grid.cols-4 { grid-template-columns: 1fr 1fr; }
  } */

















