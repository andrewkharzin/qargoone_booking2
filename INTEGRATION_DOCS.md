# AeroCargo Integration Documentation

This document outlines how to integrate the frontend components of the AeroCargo application with the provided PostgreSQL database schema. 

## Overview

The AeroCargo UI is built using Next.js 15, React, and Tailwind CSS. It features a technical dashboard aesthetic tailored for cargo aviation. The primary pages are:
1. **Dashboard (`/`)**: High-level overview.
2. **Bookings (`/bookings`)**: Management of Air Waybills (AWBs) and shipments.
3. **Flight Routing (`/flights`)**: Tracking of freighter flights and segments.
4. **ULD Planning (`/uld-planning`)**: 3D visualization and capacity management for Unit Load Devices.

## Database Mapping

To connect the UI to your backend, you will need to implement API routes (e.g., in `app/api/...`) that query the PostgreSQL database. Below is the mapping between the UI components and the SQL tables.

### 1. Bookings Page (`/bookings`)
The bookings data grid displays shipment information.
- **Tables**: `booking`, `cargo_pieces`, `participant`, `location`
- **Key Fields**:
  - `awb_ref` (from `booking`) -> AWB Number
  - `origin`, `destination` (from `booking`, mapped to `location.iata_code`) -> Routing
  - `shipper`, `consignee` (from `booking`, mapped to `participant.id`) -> Shipper / Consignee names
  - `bookingStatus` (from `booking`) -> Status (e.g., CONFIRMED, DRAFT)
  - `total_pieces`, `total_weight_kg`, `total_volume_cbm` (aggregated from `cargo_pieces` or `cargo_measurements`) -> Pcs / Wt / Vol

**Example Query**:
```sql
SELECT b.awb_ref, b.origin, b.destination, b."bookingStatus", 
       s.name as shipper_name, c.name as consignee_name,
       SUM(cp.quantity) as total_pieces, SUM(cp.total_weight_kg) as total_weight
FROM booking b
LEFT JOIN participant s ON b.shipper = s.id
LEFT JOIN participant c ON b.consignee = c.id
LEFT JOIN cargo_pieces cp ON b."businessId" = cp.booking_id
GROUP BY b."businessId", s.name, c.name;
```

### 2. Flight Routing Page (`/flights`)
Displays active freighter flights and their routing segments.
- **Tables**: `freighter_flights`, `booking_segment_flight`, `airports`
- **Key Fields**:
  - `flight_number` (from `freighter_flights`) -> Flight No
  - `aircraft_type` (from `freighter_flights`) -> Aircraft
  - `etd`, `eta`, `status` (from `freighter_flights`) -> Schedule and Status
  - `payload_weight`, `max_payload` (from `freighter_flights`) -> Load Factor % calculation
  - `route_stops` (from `freighter_flights`) -> Routing visualization dots

### 3. ULD Planning Page (`/uld-planning`)
Manages the loading of cargo into ULDs (Unit Load Devices) and visualizes it in 3D.
- **Tables**: `uld_specifications`, `freighter_shipments`, `cargo_pieces`
- **Key Fields**:
  - `iata_uld_code`, `uld_name` (from `uld_specifications`) -> ULD ID and Type
  - `max_gross_weight_kg`, `internal_volume_m3` (from `uld_specifications`) -> Max Capacity
  - `weight`, `volume`, `dimensions` (from `freighter_shipments` or `cargo_pieces`) -> Current Load and 3D Box dimensions

**3D Visualization Integration**:
The `ThreeDUldVisualizer` component expects an array of `Box3D` objects. When fetching cargo pieces assigned to a specific ULD, you must map the physical dimensions (`length_cm`, `width_cm`, `height_cm` from `cargo_pieces`) to the `w`, `d`, `h` properties of the visualizer, and calculate their `x, y, z` coordinates based on your backend load-planning algorithm.

### 4. Volumetric Calculator (Dashboard)
Calculates chargeable weight based on IATA standards.
- **Tables**: `airline_volumetric_coefficients`
- **Integration**: Fetch the active `coefficient` (default 167) for the specific airline from `airline_volumetric_coefficients` and use it in the calculator logic.

## Next Steps for Backend Integration
1. Set up a PostgreSQL client (e.g., `pg` or an ORM like `Prisma`/`Drizzle`).
2. Create Next.js API Routes (`app/api/bookings/route.ts`, etc.).
3. Replace the `mockBookings`, `flights`, and `ulds` arrays in the page components with `useEffect` fetch calls or React Server Components (fetching data directly in the server component and passing it as props to client components).
