/**
 * TypeScript interfaces for PTO (Paid Time Off) management system
 */

/**
 * Employee represents a company employee with PTO entitlement
 */
export interface Employee {
  id: string
  name: string
  startDate: string // ISO date format (YYYY-MM-DD)
  annualEntitlementDays: number // Annual PTO days (e.g., 20)
}

/**
 * LeaveRecord represents a leave request or taken leave
 * Supports both day-based and hour-based leave (8 hours = 1 day)
 */
export interface LeaveRecord {
  id: string
  employeeId: string
  startDate: string // ISO date format (YYYY-MM-DD)
  endDate: string // ISO date format (YYYY-MM-DD)
  leaveType: 'days' | 'hours' // Type of leave (full days or hourly)
  daysTaken: number // Business days (weekdays only) - used for day-based leave
  hoursTaken: number // Hours taken - used for hour-based leave (0.5 hour increments)
  status: 'approved' | 'pending' | 'rejected'
}

/**
 * PTOBalance represents calculated PTO balance for an employee
 * Includes both day and hour representations (8 hours = 1 day)
 */
export interface PTOBalance {
  employeeId: string
  accruedDays: number // Total days accrued based on weeks worked
  takenDays: number // Approved leave days taken (includes converted hours)
  pendingDays: number // Pending leave days (not yet approved, includes converted hours)
  availableDays: number // Available balance (accrued - taken)
  projectedBalance: number // Projected balance if pending leaves are approved
  // Hour-based balance fields
  accruedHours: number // Accrued days converted to hours (accruedDays × 8)
  takenHours: number // Approved leave hours taken (only from hourly leave)
  availableHours: number // Available balance in hours (availableDays × 8)
  // Status indicators
  isCapped: boolean // Deprecated - no longer using accrual cap
  isNegative: boolean // Whether balance is negative
  maxAccrual: number // Deprecated - no longer tracking max accrual
}

/**
 * PTOCalculationOptions for configurable accrual rules
 */
export interface PTOCalculationOptions {
  today?: Date // Override current date for testing
  accrualCapMultiplier?: number // Deprecated - no longer using accrual cap
  weeksPerYear?: number // Weeks in a year for accrual calculation (default: 52)
}
