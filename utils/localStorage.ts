/**
 * localStorage utility functions for persisting PTO data in the browser
 *
 * This provides a simple persistence layer that will later be replaced
 * with Supabase/Postgres API calls.
 */

import { Employee, LeaveRecord } from '@/types/pto'

const EMPLOYEES_KEY = 'pto_employees'
const LEAVE_RECORDS_KEY = 'pto_leave_records'

/**
 * Generic localStorage save function with error handling
 */
function saveToLocalStorage<T>(key: string, data: T): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data))
    }
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error)
  }
}

/**
 * Generic localStorage load function with error handling
 */
function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    if (typeof window !== 'undefined') {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    }
  } catch (error) {
    console.error(`Error loading from localStorage (${key}):`, error)
  }
  return defaultValue
}

/**
 * Save employees to localStorage
 */
export function saveEmployees(employees: Employee[]): void {
  saveToLocalStorage(EMPLOYEES_KEY, employees)
}

/**
 * Load employees from localStorage
 */
export function loadEmployees(): Employee[] {
  return loadFromLocalStorage<Employee[]>(EMPLOYEES_KEY, [])
}

/**
 * Save leave records to localStorage
 */
export function saveLeaveRecords(records: LeaveRecord[]): void {
  saveToLocalStorage(LEAVE_RECORDS_KEY, records)
}

/**
 * Load leave records from localStorage
 */
export function loadLeaveRecords(): LeaveRecord[] {
  return loadFromLocalStorage<LeaveRecord[]>(LEAVE_RECORDS_KEY, [])
}

/**
 * Clear all PTO data from localStorage (useful for testing)
 */
export function clearAllPTOData(): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(EMPLOYEES_KEY)
      localStorage.removeItem(LEAVE_RECORDS_KEY)
    }
  } catch (error) {
    console.error('Error clearing localStorage:', error)
  }
}
