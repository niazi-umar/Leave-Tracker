# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Leave Tracker** - A PTO (Paid Time Off) management application for a small construction company.

Currently in **Phase 2**: Full PTO accrual system with automatic calculations, pro-rated first year, accrual caps, and negative balance tracking. Data persists in browser localStorage.

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** with strict mode for type safety
- **React 18** with client-side state management (useState, useEffect)
- **localStorage** for data persistence (will migrate to Supabase/Postgres later)

## Development Commands

```bash
# Install dependencies (requires Node.js v18+)
npm install

# Run development server (localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure

```
/app
  layout.tsx      - Root layout with metadata
  page.tsx        - PTO management interface (employees, leave requests, balances)
  globals.css     - Comprehensive styles with tables, forms, badges

/types
  pto.ts          - TypeScript interfaces (Employee, LeaveRecord, PTOBalance)

/utils
  pto.ts          - Core PTO accrual calculation functions
  localStorage.ts - localStorage persistence utilities
```

## Current Architecture - Phase 2: PTO Accrual System

### Core Features Implemented

1. **Employee Management**
   - Add employees with name, start date, and annual entitlement
   - Automatic UUID generation for IDs
   - Delete employees (cascades to remove their leave records)

2. **Leave Request Management**
   - Create leave requests with date ranges (day-based leave)
   - Create hourly leave requests (0.5 hour increments)
   - Automatic business day calculation (excludes weekends)
   - Status tracking: approved, pending, rejected
   - Only approved leave affects available balance
   - Supports both full-day and hourly leave (8 hours = 1 day)

3. **PTO Accrual Calculation**
   - **Formula**: `Accrued Days = (Weeks Worked × Annual Entitlement) / 52`
   - **Pro-rated first year**: New employees accrue based on weeks worked, not full year
   - **Negative balance handling**: Tracks and displays when balance goes negative
   - **Pending leave projection**: Shows projected balance if pending leaves are approved

4. **Data Persistence**
   - localStorage saves employees and leave records
   - Data survives page refreshes
   - Sample data auto-loads on first visit
   - Easy to clear and reset via browser dev tools

### TypeScript Interfaces

**Employee** (`types/pto.ts:10-16`)
```typescript
interface Employee {
  id: string
  name: string
  startDate: string // ISO format (YYYY-MM-DD)
  annualEntitlementDays: number // e.g., 20
}
```

**LeaveRecord** (`types/pto.ts:19-28`)
```typescript
interface LeaveRecord {
  id: string
  employeeId: string
  startDate: string // ISO format
  endDate: string // ISO format
  leaveType: 'days' | 'hours' // Type of leave
  daysTaken: number // Business days (for day-based leave)
  hoursTaken: number // Hours (for hour-based leave, 0.5 increments)
  status: 'approved' | 'pending' | 'rejected'
}
```

**PTOBalance** (`types/pto.ts:34-49`)
```typescript
interface PTOBalance {
  employeeId: string
  accruedDays: number      // Total accrued based on weeks worked
  takenDays: number        // Approved leave taken (includes converted hours)
  pendingDays: number      // Pending leave not yet approved (includes converted hours)
  availableDays: number    // Available balance (accrued - taken)
  projectedBalance: number // Projected if pending is approved
  accruedHours: number     // Accrued days × 8
  takenHours: number       // Approved hourly leave only
  availableHours: number   // Available days × 8
  isNegative: boolean      // Whether balance is negative
}
```

### Key Utility Functions

**PTO Calculations** (`utils/pto.ts`)
- `convertHoursToDays(hours)` - Convert hours to day equivalent (hours / 8)
- `convertDaysToHours(days)` - Convert days to hours (days × 8)
- `calculateWeeksWorked(startDate, endDate?)` - Returns weeks between dates
- `calculateBusinessDays(startDate, endDate)` - Counts weekdays (excludes weekends)
- `calculateAccruedLeave(employee, options?)` - Core accrual calculation with pro-rating
- `calculateTakenLeaveHours(employeeId, leaveRecords)` - Sum of approved hourly leave only
- `calculateTakenLeave(employeeId, leaveRecords)` - Sum of approved leave (days + converted hours)
- `calculatePendingLeave(employeeId, leaveRecords)` - Sum of pending leave (days + converted hours)
- `calculateAvailableLeave(employee, leaveRecords, options?)` - Complete balance calculation (includes hour fields)

**localStorage Utilities** (`utils/localStorage.ts`)
- `saveEmployees(employees)` / `loadEmployees()` - Persist employee data
- `saveLeaveRecords(records)` / `loadLeaveRecords()` - Persist leave records
- `clearAllPTOData()` - Reset all data (useful for testing)

### Sample Data

On first load, the app initializes with 3 sample employees:
- **John Smith**: Started Jan 2023 (~2 years), 20 days annual, has day-based leave (5 days vacation, 6 days pending) and hourly leave (2.5 hours doctor appointment)
- **Sarah Johnson**: Started June 2024 (~5 months), 25 days annual, has day-based leave (3 days, 5 days pending) and hourly leave (4 hours half day)
- **Mike Williams**: Started Oct 2024 (~3 weeks), 15 days annual, no leave yet

### UI Components

**Forms** (`app/page.tsx:228-297`)
- Add Employee form: name, start date, annual days
- Add Leave Request form: employee selector, date range, status

**Tables** (`app/page.tsx:300-403`)
- Employee PTO Balances: Shows all calculations with visual indicators
- Leave Records: Lists all leave requests with status badges

**Visual Indicators**
- Red text for negative balances
- "Negative" badge for negative balances
- Color-coded status badges (green=approved, yellow=pending, red=rejected)

## PTO Accrual Logic Details

### Weekly Accrual Formula
```
Weekly Rate = Annual Entitlement / 52 weeks
Accrued Days = Weeks Worked × Weekly Rate
```

Example: Employee with 20 days/year who worked 26 weeks:
- Weekly Rate = 20 / 52 = 0.3846 days/week
- Accrued = 26 × 0.3846 = 10.00 days

### Pro-Rated First Year
Employees who start mid-year only accrue based on weeks worked, not the full annual entitlement. This is automatic - the formula naturally pro-rates based on `startDate`.

### Balance Calculation
```
Available Balance = Accrued Days - Approved Leave Days
Projected Balance = Available Balance - Pending Leave Days
```

### Negative Balances
The system allows negative balances (e.g., emergency leave exceeds accrued amount). These are:
- Displayed in red text
- Marked with "Negative" badge
- Tracked and clearly visible to managers

## Hourly Leave Support

The system supports employees taking leave in hours as well as full days, with automatic conversion for balance calculations.

### Hour-to-Day Conversion
**Standard**: 8 hours = 1 day (40-hour work week)

Examples:
- 2 hours leave = 0.25 days
- 4 hours (half day) = 0.5 days
- 8 hours = 1 full day

### How Hourly Leave Works

**Creating Hourly Leave:**
1. Select employee and start date
2. Enter hours in the "Or specify hours" field (e.g., 2.5)
3. Leave the end date field empty (ignored for hourly leave)
4. Hours are recorded in 0.5 increments (minimum half hour)

**Creating Day-Based Leave:**
1. Select employee, start date, and end date
2. Leave the hours field empty
3. System automatically calculates business days (excludes weekends)

**Form Logic:**
- If hours field is filled → Hourly leave (ignores date range)
- If hours field is empty → Day-based leave (uses date range)
- Cannot use both simultaneously

### Balance Calculations with Hours

**Taken Balance:**
- Day-based leave: Counted as days
- Hourly leave: Converted to days (hours / 8)
- Total taken = Day leave + (Hourly leave / 8)

**Display in Balance Table:**
- "Taken" column: Shows total days (includes converted hours)
- "Taken (Hrs)" column: Shows only hours from hourly leave records
- "Available (Hrs)" column: Shows available balance in hours (days × 8)

**Example Calculation:**
- Employee has: 20 days accrued
- Takes: 5 days vacation + 2.5 hours doctor appointment
- Taken (Days): 5.31 days (5 + 2.5/8)
- Taken (Hrs): 2.5 hours
- Available (Days): 14.69 days
- Available (Hrs): 117.52 hours

### Leave Records Table Display

The "Amount" column shows:
- Day-based: "5 days"
- Hour-based: "2.5 hours"

### Use Cases for Hourly Leave
- Doctor/dentist appointments (1-3 hours)
- Half-day leave (4 hours)
- Late arrival or early departure (1-2 hours)
- Personal errands (0.5-2 hours)

### Technical Implementation Notes
- `leaveType` field distinguishes between 'days' and 'hours'
- All internal calculations convert hours to days for consistency
- Accrual is always in days (based on weeks worked)
- Hours are only for taking leave, not for accruing

## localStorage Data Structure

**Keys:**
- `pto_employees` - Array of Employee objects
- `pto_leave_records` - Array of LeaveRecord objects

**Clearing Data:**
```javascript
localStorage.removeItem('pto_employees')
localStorage.removeItem('pto_leave_records')
// Or use clearAllPTOData() from utils/localStorage.ts
```

## Future Enhancements (Phase 3+)

1. **Database Integration**
   - Replace localStorage with Supabase/Postgres
   - Create API routes: `/app/api/employees`, `/app/api/leave-requests`
   - Server-side validation and calculations

2. **Authentication & Authorization**
   - Employee login (can view own balance, request leave)
   - Manager/Admin role (can approve/reject, view all employees)
   - Supabase Auth integration

3. **Approval Workflow**
   - Manager dashboard to review pending requests
   - Email notifications for request updates
   - Bulk approve/reject functionality

4. **Calendar & Reporting**
   - Visual calendar showing team leave schedules
   - Conflict detection (too many people out same day)
   - Export reports (CSV, PDF)
   - Analytics dashboard

5. **Advanced Features**
   - Leave types (vacation, sick, personal, etc.)
   - Holiday calendar (exclude holidays from business day calculation)
   - Carryover rules (max days that roll to next year)
   - Leave request history and audit log
   - Mobile responsive design improvements

## Testing the PTO System

### Day-Based Leave Tests
1. **Add a new employee** with today's date - should show near-zero accrual
2. **Add an employee** with start date 1 year ago - should show ~20 days accrued (for 20/year entitlement)
3. **Create approved leave** - watch available balance decrease
4. **Create pending leave** - available balance unchanged, but projected balance decreases
5. **Create enough leave to go negative** - should show red balance and "Negative" badge

### Hourly Leave Tests
6. **Create hourly leave** - Enter employee, start date, and 2.5 hours. Leave end date empty. Should appear as "2.5 hours" in leave records table
7. **Check hour calculations** - After adding 2.5 hours leave, "Taken (Hrs)" column should show 2.5 hrs, and "Taken" days should increase by 0.31 days (2.5/8)
8. **Create half-day leave** - Enter 4 hours. Should convert to 0.5 days in balance calculations
9. **Mix day and hour leave** - Create both 5-day vacation and 2-hour appointment for same employee. Totals should combine correctly
10. **Test half-hour increments** - Try 0.5, 1.5, 2.5 hours to verify step validation works
11. **View available hours** - Check that "Available (Hrs)" column shows correct conversion (days × 8)

## Common Development Tasks

- **Change weeks per year**: Modify `DEFAULT_WEEKS_PER_YEAR` in `utils/pto.ts` (default: 52)
- **Change hours per day**: Modify `HOURS_PER_DAY` in `utils/pto.ts` (default: 8)
- **Add new employee fields**: Update `Employee` interface in `types/pto.ts` and forms in `app/page.tsx`
- **Customize sample data**: Edit `SAMPLE_EMPLOYEES` and `initializeSampleData()` in `app/page.tsx:38-131`
- **Reset localStorage**: Open browser console and run `localStorage.clear()`
