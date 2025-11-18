/*
 * LEAVE TRACKER - Phase 2: PTO Accrual Management
 *
 * This version implements a full PTO (Paid Time Off) accrual system with:
 * - Employee management with annual entitlements
 * - Leave request tracking (approved, pending, rejected)
 * - Automatic accrual calculation based on weeks worked
 * - Pro-rated first year calculations
 * - Negative balance tracking
 * - Pending leave projections
 *
 * Data is persisted in localStorage for now, will migrate to Supabase later.
 *
 * ACCRUAL FORMULA:
 * Weekly Accrual Rate = Annual Entitlement / 52 weeks
 * Accrued Days = Weeks Worked × Weekly Rate
 * Available Balance = Accrued Days - Approved Leave Days
 * Projected Balance = Available Balance - Pending Leave Days
 */

'use client'

import { useState, useEffect, FormEvent } from 'react'
import { Employee, LeaveRecord, PTOBalance } from '@/types/pto'
import {
  calculateAvailableLeave,
  calculateBusinessDays,
} from '@/utils/pto'
import {
  saveEmployees,
  loadEmployees,
  saveLeaveRecords,
  loadLeaveRecords,
} from '@/utils/localStorage'

// Sample seed data for initial testing
const SAMPLE_EMPLOYEES: Employee[] = [
  {
    id: crypto.randomUUID(),
    name: 'John Smith',
    startDate: '2023-01-15', // ~2 years ago
    annualEntitlementDays: 20,
  },
  {
    id: crypto.randomUUID(),
    name: 'Sarah Johnson',
    startDate: '2024-06-01', // ~5 months ago
    annualEntitlementDays: 25,
  },
  {
    id: crypto.randomUUID(),
    name: 'Mike Williams',
    startDate: '2024-10-15', // ~3 weeks ago
    annualEntitlementDays: 15,
  },
]

const SAMPLE_LEAVE_RECORDS: LeaveRecord[] = []

// Initialize sample leave records with employee IDs
function initializeSampleData(): { employees: Employee[], leaveRecords: LeaveRecord[] } {
  const employees = [...SAMPLE_EMPLOYEES]
  const leaveRecords: LeaveRecord[] = [
    // Day-based leave examples
    {
      id: crypto.randomUUID(),
      employeeId: employees[0].id, // John Smith
      startDate: '2024-07-01',
      endDate: '2024-07-05',
      leaveType: 'days',
      daysTaken: 5,
      hoursTaken: 0,
      status: 'approved',
    },
    {
      id: crypto.randomUUID(),
      employeeId: employees[0].id, // John Smith
      startDate: '2024-12-20',
      endDate: '2024-12-27',
      leaveType: 'days',
      daysTaken: 6,
      hoursTaken: 0,
      status: 'pending',
    },
    // Hourly leave example - doctor appointment
    {
      id: crypto.randomUUID(),
      employeeId: employees[0].id, // John Smith
      startDate: '2024-08-15',
      endDate: '2024-08-15',
      leaveType: 'hours',
      daysTaken: 0,
      hoursTaken: 2.5,
      status: 'approved',
    },
    {
      id: crypto.randomUUID(),
      employeeId: employees[1].id, // Sarah Johnson
      startDate: '2024-09-10',
      endDate: '2024-09-12',
      leaveType: 'days',
      daysTaken: 3,
      hoursTaken: 0,
      status: 'approved',
    },
    // Hourly leave example - half day
    {
      id: crypto.randomUUID(),
      employeeId: employees[1].id, // Sarah Johnson
      startDate: '2024-10-03',
      endDate: '2024-10-03',
      leaveType: 'hours',
      daysTaken: 0,
      hoursTaken: 4,
      status: 'approved',
    },
    {
      id: crypto.randomUUID(),
      employeeId: employees[1].id, // Sarah Johnson
      startDate: '2024-11-25',
      endDate: '2024-11-29',
      leaveType: 'days',
      daysTaken: 5,
      hoursTaken: 0,
      status: 'pending',
    },
  ]

  return { employees, leaveRecords }
}

export default function Home() {
  // State management
  const [employees, setEmployees] = useState<Employee[]>([])
  const [leaveRecords, setLeaveRecords] = useState<LeaveRecord[]>([])
  const [balances, setBalances] = useState<PTOBalance[]>([])

  // Employee form state
  const [empName, setEmpName] = useState('')
  const [empStartDate, setEmpStartDate] = useState('')
  const [empAnnualDays, setEmpAnnualDays] = useState('20')

  // Leave request form state
  const [leaveEmployeeId, setLeaveEmployeeId] = useState('')
  const [leaveStartDate, setLeaveStartDate] = useState('')
  const [leaveEndDate, setLeaveEndDate] = useState('')
  const [leaveHours, setLeaveHours] = useState('')
  const [leaveStatus, setLeaveStatus] = useState<'approved' | 'pending' | 'rejected'>('pending')

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedEmployees = loadEmployees()
    const loadedRecords = loadLeaveRecords()

    // If no data exists, initialize with sample data
    if (loadedEmployees.length === 0) {
      const { employees: sampleEmps, leaveRecords: sampleRecords } = initializeSampleData()
      setEmployees(sampleEmps)
      setLeaveRecords(sampleRecords)
      saveEmployees(sampleEmps)
      saveLeaveRecords(sampleRecords)
    } else {
      setEmployees(loadedEmployees)
      setLeaveRecords(loadedRecords)
    }
  }, [])

  // Recalculate balances whenever employees or leave records change
  useEffect(() => {
    const newBalances = employees.map((emp) =>
      calculateAvailableLeave(emp, leaveRecords)
    )
    setBalances(newBalances)
  }, [employees, leaveRecords])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (employees.length > 0) {
      saveEmployees(employees)
    }
  }, [employees])

  useEffect(() => {
    saveLeaveRecords(leaveRecords)
  }, [leaveRecords])

  // Handle adding a new employee
  const handleAddEmployee = (e: FormEvent) => {
    e.preventDefault()

    if (!empName.trim() || !empStartDate || !empAnnualDays) return

    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      name: empName.trim(),
      startDate: empStartDate,
      annualEntitlementDays: parseFloat(empAnnualDays),
    }

    setEmployees([...employees, newEmployee])
    setEmpName('')
    setEmpStartDate('')
    setEmpAnnualDays('20')
  }

  // Handle deleting an employee
  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id))
    // Also remove associated leave records
    setLeaveRecords(leaveRecords.filter((record) => record.employeeId !== id))
  }

  // Handle adding a leave request
  const handleAddLeaveRequest = (e: FormEvent) => {
    e.preventDefault()

    if (!leaveEmployeeId || !leaveStartDate) return

    let newLeaveRecord: LeaveRecord

    // Check if this is hour-based or day-based leave
    if (leaveHours && parseFloat(leaveHours) > 0) {
      // Hour-based leave: use hours field, ignore date range
      newLeaveRecord = {
        id: crypto.randomUUID(),
        employeeId: leaveEmployeeId,
        startDate: leaveStartDate,
        endDate: leaveStartDate, // Same day for hourly leave
        leaveType: 'hours',
        daysTaken: 0,
        hoursTaken: parseFloat(leaveHours),
        status: leaveStatus,
      }
    } else {
      // Day-based leave: use date range (existing behavior)
      if (!leaveEndDate) return // End date required for day-based leave

      const daysTaken = calculateBusinessDays(leaveStartDate, leaveEndDate)

      newLeaveRecord = {
        id: crypto.randomUUID(),
        employeeId: leaveEmployeeId,
        startDate: leaveStartDate,
        endDate: leaveEndDate,
        leaveType: 'days',
        daysTaken,
        hoursTaken: 0,
        status: leaveStatus,
      }
    }

    setLeaveRecords([...leaveRecords, newLeaveRecord])
    setLeaveStartDate('')
    setLeaveEndDate('')
    setLeaveHours('')
  }

  // Handle deleting a leave record
  const handleDeleteLeaveRecord = (id: string) => {
    setLeaveRecords(leaveRecords.filter((record) => record.id !== id))
  }

  // Helper to get employee name by ID
  const getEmployeeName = (id: string): string => {
    return employees.find((emp) => emp.id === id)?.name || 'Unknown'
  }

  // Helper to get balance for an employee
  const getBalance = (employeeId: string): PTOBalance | undefined => {
    return balances.find((b) => b.employeeId === employeeId)
  }

  return (
    <main>
      <h1>Leave Tracker - PTO Management</h1>
      <p className="subtitle">
        Automatic PTO accrual based on weeks worked • Pro-rated first year
      </p>

      {/* Employee Management Section */}
      <section className="section">
        <h2>Add Employee</h2>
        <form onSubmit={handleAddEmployee} className="employee-form">
          <input
            type="text"
            value={empName}
            onChange={(e) => setEmpName(e.target.value)}
            placeholder="Employee name"
            required
          />
          <input
            type="date"
            value={empStartDate}
            onChange={(e) => setEmpStartDate(e.target.value)}
            required
          />
          <input
            type="number"
            value={empAnnualDays}
            onChange={(e) => setEmpAnnualDays(e.target.value)}
            placeholder="Annual days (e.g., 20)"
            min="0"
            step="0.5"
            required
          />
          <button type="submit">Add Employee</button>
        </form>
      </section>

      {/* Leave Request Section */}
      <section className="section">
        <h2>Add Leave Request</h2>
        <form onSubmit={handleAddLeaveRequest} className="leave-form">
          <select
            value={leaveEmployeeId}
            onChange={(e) => setLeaveEmployeeId(e.target.value)}
            required
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={leaveStartDate}
            onChange={(e) => setLeaveStartDate(e.target.value)}
            placeholder="Start date"
            required
          />
          <input
            type="date"
            value={leaveEndDate}
            onChange={(e) => setLeaveEndDate(e.target.value)}
            placeholder="End date"
          />
          <input
            type="number"
            value={leaveHours}
            onChange={(e) => setLeaveHours(e.target.value)}
            placeholder="Or specify hours (e.g., 2.5)"
            min="0"
            step="0.5"
          />
          <select
            value={leaveStatus}
            onChange={(e) => setLeaveStatus(e.target.value as 'approved' | 'pending' | 'rejected')}
          >
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <button type="submit">Add Leave Request</button>
        </form>
        <p className="form-hint">
          For full-day leave: Select start and end dates. For hourly leave: Select start date and enter hours (e.g., 2.5 for 2.5 hours).
        </p>
      </section>

      {/* Employee PTO Balances Table */}
      <section className="section">
        <h2>Employee PTO Balances</h2>
        {employees.length === 0 ? (
          <p>No employees yet. Add one above!</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Start Date</th>
                  <th>Annual Days</th>
                  <th>Accrued</th>
                  <th>Taken</th>
                  <th>Taken (Hrs)</th>
                  <th>Pending</th>
                  <th>Available</th>
                  <th>Available (Hrs)</th>
                  <th>Projected</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => {
                  const balance = getBalance(emp.id)
                  return (
                    <tr key={emp.id}>
                      <td>{emp.name}</td>
                      <td>{emp.startDate}</td>
                      <td>{emp.annualEntitlementDays}</td>
                      <td>{balance?.accruedDays.toFixed(2) || '0.00'}</td>
                      <td>{balance?.takenDays.toFixed(2) || '0.00'}</td>
                      <td>{balance?.takenHours.toFixed(2) || '0.00'} hrs</td>
                      <td>{balance?.pendingDays.toFixed(2) || '0.00'}</td>
                      <td className={balance?.isNegative ? 'negative' : ''}>
                        {balance?.availableDays.toFixed(2) || '0.00'}
                      </td>
                      <td className={balance?.isNegative ? 'negative' : ''}>
                        {balance?.availableHours.toFixed(2) || '0.00'} hrs
                      </td>
                      <td className={balance && balance.projectedBalance < 0 ? 'negative' : ''}>
                        {balance?.projectedBalance.toFixed(2) || '0.00'}
                      </td>
                      <td>
                        {balance?.isNegative && <span className="badge negative-badge">Negative</span>}
                      </td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteEmployee(emp.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Leave Records Table */}
      <section className="section">
        <h2>Leave Records</h2>
        {leaveRecords.length === 0 ? (
          <p>No leave records yet.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{getEmployeeName(record.employeeId)}</td>
                    <td>{record.startDate}</td>
                    <td>{record.endDate}</td>
                    <td>
                      {record.leaveType === 'days'
                        ? `${record.daysTaken} ${record.daysTaken === 1 ? 'day' : 'days'}`
                        : `${record.hoursTaken} ${record.hoursTaken === 1 ? 'hour' : 'hours'}`
                      }
                    </td>
                    <td>
                      <span className={`badge status-${record.status}`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteLeaveRecord(record.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}
