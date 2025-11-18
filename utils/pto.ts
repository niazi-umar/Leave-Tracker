/**
 * PTO (Paid Time Off) Accrual Calculation Utilities
 *
 * This module implements the core logic for calculating PTO accruals
 * based on weeks worked, with support for:
 * - Pro-rated first year calculations
 * - Negative balance handling
 * - Pending leave projections
 */

import { Employee, LeaveRecord, PTOBalance, PTOCalculationOptions } from '@/types/pto'

// Default configuration
const DEFAULT_WEEKS_PER_YEAR = 52
const HOURS_PER_DAY = 8 // Standard 8-hour workday

/**
 * Convert hours to day equivalent
 * Based on 8-hour workday standard
 *
 * @param hours - Number of hours
 * @returns Equivalent days
 */
export function convertHoursToDays(hours: number): number {
  return hours / HOURS_PER_DAY
}

/**
 * Convert days to hours
 * Based on 8-hour workday standard
 *
 * @param days - Number of days
 * @returns Equivalent hours
 */
export function convertDaysToHours(days: number): number {
  return days * HOURS_PER_DAY
}

/**
 * Calculate the number of weeks an employee has worked
 *
 * @param startDate - Employee start date (ISO string)
 * @param endDate - End date for calculation (defaults to today)
 * @returns Number of complete weeks worked
 */
export function calculateWeeksWorked(startDate: string, endDate?: Date): number {
  const start = new Date(startDate)
  const end = endDate || new Date()

  const millisecondsDiff = end.getTime() - start.getTime()
  const daysDiff = millisecondsDiff / (1000 * 60 * 60 * 24)
  const weeksWorked = Math.floor(daysDiff / 7)

  return Math.max(0, weeksWorked) // Never return negative weeks
}

/**
 * Calculate business days (weekdays only) between two dates
 * Excludes weekends but does not account for holidays
 *
 * @param startDate - Start date (ISO string)
 * @param endDate - End date (ISO string)
 * @returns Number of business days
 */
export function calculateBusinessDays(startDate: string, endDate: string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)

  let businessDays = 0
  const currentDate = new Date(start)

  // Iterate through each day in the range
  while (currentDate <= end) {
    const dayOfWeek = currentDate.getDay()
    // 0 = Sunday, 6 = Saturday
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      businessDays++
    }
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return businessDays
}

/**
 * Calculate accrued PTO days for an employee with pro-rated first year
 *
 * Formula:
 * - Weekly accrual rate = annualEntitlementDays / 52 weeks
 * - Accrued days = weeksWorked × weekly rate
 *
 * Pro-rated first year: Employees who start mid-year only accrue
 * based on weeks worked, not the full annual entitlement.
 *
 * @param employee - Employee object
 * @param options - Calculation options
 * @returns Accrued PTO days
 */
export function calculateAccruedLeave(
  employee: Employee,
  options: PTOCalculationOptions = {}
): number {
  const {
    today = new Date(),
    weeksPerYear = DEFAULT_WEEKS_PER_YEAR,
  } = options

  // Calculate weeks worked since start date
  const weeksWorked = calculateWeeksWorked(employee.startDate, today)

  // Calculate weekly accrual rate
  const weeklyAccrualRate = employee.annualEntitlementDays / weeksPerYear

  // Calculate total accrued days
  const accruedDays = weeksWorked * weeklyAccrualRate

  return Number(accruedDays.toFixed(4)) // Round to 4 decimal places
}

/**
 * Calculate total approved leave hours taken by an employee
 * Returns only the hours from hourly leave records
 *
 * @param employeeId - Employee ID
 * @param leaveRecords - All leave records
 * @returns Total approved leave hours
 */
export function calculateTakenLeaveHours(employeeId: string, leaveRecords: LeaveRecord[]): number {
  return leaveRecords
    .filter((record) => record.employeeId === employeeId && record.status === 'approved' && record.leaveType === 'hours')
    .reduce((total, record) => total + (record.hoursTaken || 0), 0)
}

/**
 * Calculate total approved leave days taken by an employee
 * Includes both day-based leave and hour-based leave (converted to days)
 *
 * @param employeeId - Employee ID
 * @param leaveRecords - All leave records
 * @returns Total approved leave days (including converted hours)
 */
export function calculateTakenLeave(employeeId: string, leaveRecords: LeaveRecord[]): number {
  return leaveRecords
    .filter((record) => record.employeeId === employeeId && record.status === 'approved')
    .reduce((total, record) => {
      if (record.leaveType === 'days') {
        return total + record.daysTaken
      } else {
        // Convert hours to days
        return total + convertHoursToDays(record.hoursTaken || 0)
      }
    }, 0)
}

/**
 * Calculate total pending leave days for an employee
 * Includes both day-based leave and hour-based leave (converted to days)
 *
 * @param employeeId - Employee ID
 * @param leaveRecords - All leave records
 * @returns Total pending leave days (including converted hours)
 */
export function calculatePendingLeave(employeeId: string, leaveRecords: LeaveRecord[]): number {
  return leaveRecords
    .filter((record) => record.employeeId === employeeId && record.status === 'pending')
    .reduce((total, record) => {
      if (record.leaveType === 'days') {
        return total + record.daysTaken
      } else {
        // Convert hours to days
        return total + convertHoursToDays(record.hoursTaken || 0)
      }
    }, 0)
}

/**
 * Calculate complete PTO balance for an employee
 *
 * This is the main function that brings together all calculations:
 * - Accrued days (with pro-rating)
 * - Approved leave taken
 * - Pending leave
 * - Available balance (can be negative)
 * - Projected balance (if pending leaves are approved)
 *
 * @param employee - Employee object
 * @param leaveRecords - All leave records
 * @param options - Calculation options
 * @returns Complete PTOBalance object
 */
export function calculateAvailableLeave(
  employee: Employee,
  leaveRecords: LeaveRecord[],
  options: PTOCalculationOptions = {}
): PTOBalance {
  // Calculate accrued days
  const accruedDays = calculateAccruedLeave(employee, options)

  // Calculate taken days (approved only, includes converted hours)
  const takenDays = calculateTakenLeave(employee.id, leaveRecords)

  // Calculate taken hours (from hourly leave only)
  const takenHours = calculateTakenLeaveHours(employee.id, leaveRecords)

  // Calculate pending days (includes converted hours)
  const pendingDays = calculatePendingLeave(employee.id, leaveRecords)

  // Calculate available balance (can be negative if over-used)
  const availableDays = accruedDays - takenDays

  // Calculate projected balance (if all pending leaves are approved)
  const projectedBalance = availableDays - pendingDays

  // Calculate hour-based balances
  const accruedHours = convertDaysToHours(accruedDays)
  const availableHours = convertDaysToHours(availableDays)

  // Check if balance is negative
  const isNegative = availableDays < 0

  return {
    employeeId: employee.id,
    accruedDays: Number(accruedDays.toFixed(2)),
    takenDays: Number(takenDays.toFixed(2)),
    pendingDays: Number(pendingDays.toFixed(2)),
    availableDays: Number(availableDays.toFixed(2)),
    projectedBalance: Number(projectedBalance.toFixed(2)),
    accruedHours: Number(accruedHours.toFixed(2)),
    takenHours: Number(takenHours.toFixed(2)),
    availableHours: Number(availableHours.toFixed(2)),
    isCapped: false, // No longer using accrual cap
    isNegative,
    maxAccrual: 0, // No longer tracking max accrual
  }
}

/**
 * Calculate PTO balances for multiple employees
 *
 * @param employees - Array of employees
 * @param leaveRecords - All leave records
 * @param options - Calculation options
 * @returns Array of PTOBalance objects
 */
export function calculateAllBalances(
  employees: Employee[],
  leaveRecords: LeaveRecord[],
  options: PTOCalculationOptions = {}
): PTOBalance[] {
  return employees.map((employee) =>
    calculateAvailableLeave(employee, leaveRecords, options)
  )
}
