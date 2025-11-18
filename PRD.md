# Product Requirements Document (PRD)
## Leave Tracker - PTO Management System

**Version:** 1.0
**Last Updated:** November 2025
**Timeline:** 3-6 Month Roadmap (Q1-Q2 2026)
**Status:** Planning Phase

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Problem Statement](#problem-statement)
3. [User Personas](#user-personas)
4. [Product Vision & Goals](#product-vision--goals)
5. [Feature Requirements](#feature-requirements)
6. [Technical Requirements](#technical-requirements)
7. [Success Metrics](#success-metrics)
8. [Implementation Roadmap](#implementation-roadmap)
9. [Nice-to-Have Features](#nice-to-have-features)
10. [Risks & Mitigation](#risks--mitigation)
11. [Appendix](#appendix)

---

## Executive Summary

### Overview
Leave Tracker is a lightweight PTO (Paid Time Off) management system designed specifically for small construction companies. The product enables employees to request leave from anywhere, managers to approve requests on-the-go, and administrators to maintain accurate leave balances with minimal overhead.

### Current State (Phase 2)
- ✅ Core PTO accrual calculations with pro-rated first year
- ✅ Day-based and hourly leave tracking
- ✅ Basic employee management
- ✅ localStorage-based data persistence
- ✅ Desktop-focused web interface

### Strategic Direction (Phase 3)
This PRD outlines a **3-6 month transformation** to make Leave Tracker production-ready for construction teams, with emphasis on:
1. **Mobile-first experience** for field workers
2. **Streamlined approval workflow** for busy managers
3. **Enterprise-grade data persistence** and security
4. **Real-time notifications** to reduce communication friction

### Target Users
- Small construction companies (5-50 employees)
- Mix of office staff and field workers
- Managers who spend 80% of time on job sites
- HR/Admin with limited technical expertise

### Key Success Metrics
- 60%+ of all interactions happen on mobile devices
- Average approval time reduced to <4 hours
- Zero data loss incidents post-migration
- User satisfaction score of 4.0+/5.0

---

## Problem Statement

### Current Industry Challenges

#### 1. **The Spreadsheet Problem**
Most small construction companies track PTO in Excel or Google Sheets:
- ❌ No mobile access (spreadsheets don't work on phones)
- ❌ Manual calculations prone to errors
- ❌ No approval workflow (email chaos)
- ❌ No audit trail or version history
- ❌ Lost data when files are corrupted

#### 2. **The Field Worker Challenge**
Construction employees are rarely at a desk:
- 🚧 Working on job sites 90% of the time
- 📱 Primary device is a smartphone, not laptop
- ⏰ Need to request leave during lunch breaks or after hours
- 🏗️ Can't wait until they return to office to submit requests

#### 3. **The Manager Approval Bottleneck**
Construction managers are stretched thin:
- 👷 Managing multiple job sites simultaneously
- 📧 Drowning in email and text messages
- ⚡ Need quick approve/reject capability from phone
- 📊 No visibility into team coverage when approving leave
- 🕐 Approval delays cause frustration and planning issues

#### 4. **Existing Solutions Don't Fit**
Enterprise HR systems (BambooHR, Gusto, Rippling) are:
- 💰 Too expensive ($8-15/user/month = $400-750/month for 50 employees)
- 🤯 Over-featured and complex (onboarding, payroll, benefits)
- 🐌 Slow and bloated for simple PTO tracking needs
- 🎯 Not optimized for construction industry workflows

### Opportunity Statement

**There is a significant gap in the market for a mobile-first, affordable, construction-focused PTO management tool that is simple enough for non-technical teams but powerful enough to handle accrual calculations and approval workflows.**

Leave Tracker can fill this gap by focusing on:
- **Simplicity**: Only PTO tracking, nothing else
- **Mobile-first**: Designed for phones, not desktop
- **Speed**: Fast approval workflows, minimal clicks
- **Affordability**: Open-source or low-cost SaaS model

---

## User Personas

### Persona 1: Carlos - The Field Worker

**Role:** Carpenter, 4 years with company
**Age:** 32
**Tech Comfort:** Medium (uses smartphone daily)
**Primary Device:** iPhone 12
**Work Pattern:** On job sites Mon-Fri 7am-4pm

#### Goals
- Request PTO quickly during lunch breaks
- Check remaining PTO balance before planning trips
- Get instant confirmation when leave is approved
- Avoid calling/texting boss for simple leave requests

#### Pain Points
- Can't access company laptop during work hours
- Current spreadsheet system requires desktop access
- Has to text manager and wait for approval via text
- Doesn't know if he has enough PTO before asking

#### User Stories
1. "As a field worker, I want to request PTO from my phone so I can submit requests during my lunch break"
2. "As an employee, I want to see my available PTO balance in seconds so I can plan vacations confidently"
3. "As a field worker, I want to receive push notifications when my leave is approved so I don't have to keep checking"

---

### Persona 2: Jennifer - The Construction Manager

**Role:** Site Manager, 8 years with company
**Age:** 41
**Tech Comfort:** Medium (uses smartphone + iPad)
**Primary Device:** iPhone 13 Pro
**Work Pattern:** Manages 3 job sites, in office only Friday afternoons

#### Goals
- Approve/reject leave requests in <30 seconds from phone
- See team calendar to avoid approving overlapping leave
- Delegate approval to assistant manager when unavailable
- Get notified immediately when requests come in

#### Pain Points
- Receives leave requests via text, email, and in-person (chaos)
- No visibility into team schedule when approving requests
- Approval process requires opening laptop and updating spreadsheet
- Forgets to respond to requests, causing delays and frustration
- Can't approve during early morning site walkthroughs

#### User Stories
1. "As a manager, I want to approve leave with a single tap on my phone so I can respond instantly from job sites"
2. "As a manager, I want to see who else is off before approving so I don't leave the team understaffed"
3. "As a manager, I want to get push notifications for new requests so nothing falls through the cracks"
4. "As a manager, I want to add a comment when rejecting leave so employees understand the reason"

---

### Persona 3: Lisa - The HR Administrator

**Role:** Office Manager / HR Lead, 12 years with company
**Age:** 54
**Tech Comfort:** Low-Medium (prefers desktop)
**Primary Device:** Windows PC + iPhone 11
**Work Pattern:** Office-based, Mon-Fri 8am-5pm

#### Goals
- Maintain accurate PTO balances for all employees
- Generate year-end reports for accounting
- Onboard new employees with correct PTO entitlements
- Audit historical leave records when questions arise
- Ensure compliance with state labor laws

#### Pain Points
- Current spreadsheet has formula errors
- No backup system - lives in fear of data loss
- Manual entry of start dates and accrual calculations
- Can't easily generate reports for auditors
- Employees constantly asking "how much PTO do I have?"

#### User Stories
1. "As an admin, I want automatic PTO accrual calculations so I never make manual errors"
2. "As an admin, I want to export leave history to CSV so I can provide reports to accounting"
3. "As an admin, I want all data backed up automatically so I don't worry about losing records"
4. "As an admin, I want to edit employee records when mistakes happen so I can fix errors without deleting"

---

## Product Vision & Goals

### Vision Statement

**"Make PTO management invisible for construction teams - so simple that it never gets in the way of building things."**

### Product Principles

1. **Mobile-First, Desktop-Second**: Every feature must work perfectly on a 5-inch phone screen
2. **Speed Over Features**: 80% of actions should take <10 seconds
3. **Zero Training Required**: Interface so intuitive that new users succeed without documentation
4. **Resilient & Reliable**: Never lose data, never go down, never surprise users
5. **Construction-Focused**: Optimize for industry-specific workflows, not generic HR

### Goals for Next 3-6 Months

#### Primary Goals (Must-Have)

| Priority | Goal | Success Metric | Timeline |
|----------|------|----------------|----------|
| P0 | **Migrate to Production Database** | Zero data loss, <100ms query times | Month 1 |
| P0 | **Implement User Authentication** | 100% of users have secure accounts | Month 1-2 |
| P0 | **Launch Mobile-Optimized UI** | 60%+ traffic from mobile, 4.0+ UX rating | Month 2-3 |
| P0 | **Ship Manager Approval Workflow** | <4hr average approval time | Month 3-4 |

#### Secondary Goals (Should-Have)

| Priority | Goal | Success Metric | Timeline |
|----------|------|----------------|----------|
| P1 | **Add Email/Push Notifications** | 90%+ notification delivery rate | Month 3-4 |
| P1 | **Build Calendar View** | 50%+ of managers use weekly | Month 4-5 |
| P1 | **Support Multiple Leave Types** | Vacation, Sick, Personal differentiated | Month 5-6 |

#### Tertiary Goals (Nice-to-Have)

| Priority | Goal | Success Metric | Timeline |
|----------|------|----------------|----------|
| P2 | **Export Reports (CSV/PDF)** | Used by admin 2x/month | Month 5-6 |
| P2 | **Conflict Detection** | Prevents 90% of understaffing | Month 6 |

---

## Feature Requirements

### Phase 1: Foundation (Months 1-2)

#### 1.1 Database Migration

**Priority:** P0 (Critical)
**User Story:** "As an admin, I want reliable cloud storage so data never gets lost"

**Requirements:**
- [ ] Migrate from localStorage to Supabase (PostgreSQL)
- [ ] Create database schema for employees, leave_records, users tables
- [ ] Implement Supabase client SDK for data access
- [ ] Add server-side validation in Next.js API routes
- [ ] Create data migration script for existing localStorage users
- [ ] Set up automated daily backups to cloud storage
- [ ] Implement row-level security (RLS) policies in Supabase

**Acceptance Criteria:**
- ✅ All localStorage data successfully migrated to Supabase
- ✅ API response times <100ms for standard queries
- ✅ Zero data inconsistencies or calculation errors post-migration
- ✅ Automated backups run daily at 2am UTC
- ✅ Users can access historical data from localStorage era

**Technical Notes:**
- Use Supabase's real-time subscriptions for live updates
- Implement optimistic UI updates for perceived performance
- Add connection retry logic for offline scenarios

---

#### 1.2 User Authentication & Authorization

**Priority:** P0 (Critical)
**User Story:** "As a user, I want secure login so only authorized people can access our PTO data"

**Requirements:**
- [ ] Implement Supabase Auth with email/password
- [ ] Add "magic link" passwordless login option (email-only)
- [ ] Create role-based access control (RBAC): Employee, Manager, Admin
- [ ] Build registration flow for new employees
- [ ] Implement password reset via email
- [ ] Add session management with automatic logout after 7 days
- [ ] Create admin interface to manage user roles

**User Roles:**

| Role | Permissions |
|------|-------------|
| **Employee** | View own PTO balance, submit leave requests, view own history |
| **Manager** | All Employee permissions + approve/reject team requests, view team calendar |
| **Admin** | All Manager permissions + manage all employees, edit PTO balances, export reports |

**Acceptance Criteria:**
- ✅ Users can register with work email address
- ✅ Magic link login works within 5 minutes
- ✅ Employees can only see their own data
- ✅ Managers can only manage their direct reports
- ✅ Admins can access all features and data
- ✅ Session expires after 7 days of inactivity

**Technical Notes:**
- Use Supabase Auth for OAuth (future: Google SSO)
- Store user roles in `users` table with foreign key to employees
- Implement middleware to protect API routes by role

---

### Phase 2: Mobile-First Redesign (Months 2-3)

#### 2.1 Responsive Mobile UI

**Priority:** P0 (Critical)
**User Story:** "As a field worker, I want the entire app to work perfectly on my phone"

**Requirements:**
- [ ] Redesign all pages with mobile-first approach
- [ ] Replace data tables with card-based layouts on mobile (<768px)
- [ ] Implement bottom sheet modals for forms (iOS/Android native feel)
- [ ] Add large, thumb-friendly touch targets (min 44×44px)
- [ ] Use native HTML5 date/time pickers for better mobile UX
- [ ] Implement pull-to-refresh gesture on main pages
- [ ] Add haptic feedback for key actions (approve/reject)
- [ ] Optimize font sizes for readability without zooming (16px minimum)

**Mobile Navigation:**
- Bottom navigation bar with 4 tabs: Dashboard, Request Leave, Calendar, Profile
- Sticky headers on scroll
- Collapsible filters and advanced options

**Acceptance Criteria:**
- ✅ All features accessible and usable on 375×667px screen (iPhone SE)
- ✅ Forms completable with one thumb
- ✅ No horizontal scrolling on any mobile screen
- ✅ Lighthouse mobile score >90
- ✅ App feels native, not like a desktop site squeezed onto mobile

**Design References:**
- Slack mobile app (bottom sheet modals)
- Gmail mobile (card-based lists)
- Uber (large action buttons)

---

#### 2.2 Progressive Web App (PWA) Features

**Priority:** P1 (High)
**User Story:** "As a user, I want to install the app on my phone like a native app"

**Requirements:**
- [ ] Create manifest.json with app icons (192px, 512px)
- [ ] Implement service worker for offline functionality
- [ ] Add "Add to Home Screen" prompt for iOS and Android
- [ ] Cache critical assets for offline viewing
- [ ] Display offline indicator when no connection
- [ ] Queue leave requests when offline, sync when online

**Acceptance Criteria:**
- ✅ App can be installed to home screen on iOS and Android
- ✅ App launches in standalone mode (no browser chrome)
- ✅ Users can view PTO balance and history while offline
- ✅ Offline requests sync automatically when connection restored
- ✅ PWA Lighthouse score >90

---

### Phase 3: Approval Workflow (Months 3-4)

#### 3.1 Manager Dashboard

**Priority:** P0 (Critical)
**User Story:** "As a manager, I want a dedicated page to review all pending leave requests"

**Requirements:**
- [ ] Create `/manager/dashboard` route (manager role only)
- [ ] Display all pending requests for manager's team
- [ ] Show employee name, dates, duration, current PTO balance
- [ ] Add one-tap approve/reject buttons with confirmation
- [ ] Enable bulk actions (approve multiple requests at once)
- [ ] Display team calendar showing who's already off
- [ ] Show conflict warnings (>2 people off same day)
- [ ] Add optional comment field when rejecting
- [ ] Sort by submission date (oldest first)
- [ ] Filter by employee, date range, leave type

**Dashboard Cards (Mobile):**
Each pending request shown as a card with:
- Employee name and photo (if available)
- Dates requested (formatted: "Dec 20-22, 2025")
- Duration (e.g., "3 days")
- Current balance (e.g., "12.5 days available")
- Large Approve (green) and Reject (red) buttons
- Warning indicator if conflicts exist

**Acceptance Criteria:**
- ✅ Managers see only their team's requests
- ✅ Approve/reject action completes in <2 seconds
- ✅ Employee receives notification within 30 seconds
- ✅ Conflict warnings appear for >2 employees off same day
- ✅ Comments required when rejecting a request
- ✅ Manager can approve from lock screen notification (stretch goal)

---

#### 3.2 Real-Time Notifications

**Priority:** P0 (Critical)
**User Story:** "As an employee, I want instant notification when my leave is approved"

**Requirements:**
- [ ] Implement email notifications via SendGrid or Supabase Email
- [ ] Add push notifications for mobile devices (Web Push API)
- [ ] Create notification preferences page (email on/off, push on/off)
- [ ] Send notifications for: request submitted, approved, rejected, modified
- [ ] Include deep links in notifications (tap to open request)
- [ ] Add notification history/inbox in app
- [ ] Display unread notification badge on navigation

**Notification Events:**

| Event | Recipient | Channels | Example |
|-------|-----------|----------|---------|
| Leave submitted | Manager | Email + Push | "Carlos requested 3 days off (Dec 20-22)" |
| Leave approved | Employee | Email + Push | "Your leave request (Dec 20-22) was approved" |
| Leave rejected | Employee | Email + Push | "Your leave request was declined: [reason]" |
| Reminder | Manager | Email | "You have 3 pending leave requests awaiting approval" |

**Acceptance Criteria:**
- ✅ Notifications delivered within 30 seconds of action
- ✅ 95%+ delivery success rate
- ✅ Deep links open correct screen in app
- ✅ Users can disable notifications per channel
- ✅ No duplicate notifications sent

**Technical Notes:**
- Use Supabase real-time for instant updates
- Web Push API for mobile notifications (requires HTTPS)
- Email fallback if push not supported
- Store notification preferences in user_settings table

---

#### 3.3 Request Status Tracking

**Priority:** P1 (High)
**User Story:** "As an employee, I want to see the status of my leave requests at a glance"

**Requirements:**
- [ ] Redesign leave request list with clear status indicators
- [ ] Add status badges: Pending (yellow), Approved (green), Rejected (red)
- [ ] Show approval timeline (submitted date, approved date, approved by)
- [ ] Display rejection reason if applicable
- [ ] Add ability to cancel pending requests
- [ ] Enable editing of pending requests (before approval)
- [ ] Show notification dot for new status changes

**Acceptance Criteria:**
- ✅ Status changes visible within 5 seconds of manager action
- ✅ Employees can cancel pending requests with one tap
- ✅ Edit capability for pending requests only
- ✅ Audit trail shows who approved and when

---

### Phase 4: Enhanced Features (Months 4-6)

#### 4.1 Team Calendar View

**Priority:** P1 (High)
**User Story:** "As a manager, I want a calendar showing who's off when"

**Requirements:**
- [ ] Create interactive monthly calendar view
- [ ] Display approved leave as colored blocks on calendar
- [ ] Show employee names on dates they're off
- [ ] Add color coding by leave type (vacation=blue, sick=red, personal=yellow)
- [ ] Enable day click to see full list of people off that day
- [ ] Add capacity indicator (e.g., "3/10 employees off")
- [ ] Support month/week/day views (default: month)
- [ ] Add "export to iCal" feature for external calendar sync

**Calendar Design (Mobile):**
- Swipe left/right to change months
- Tap date to see details in bottom sheet
- Color dots indicate leave (multiple colors if multiple types)
- Today's date highlighted

**Acceptance Criteria:**
- ✅ Calendar loads in <1 second
- ✅ Shows up to 50 employees without performance issues
- ✅ Conflicts visually obvious (red warning icon on date)
- ✅ Manager can navigate 12 months forward/backward
- ✅ Calendar syncs in real-time when leave approved

**Technical Notes:**
- Consider using FullCalendar.js or custom React component
- Cache calendar data for offline viewing
- Implement virtual scrolling for large teams

---

#### 4.2 Multiple Leave Types

**Priority:** P1 (High)
**User Story:** "As an admin, I want to track vacation, sick, and personal leave separately"

**Requirements:**
- [ ] Add `leave_type` field to leave_records table: vacation, sick, personal, other
- [ ] Create leave type policies (e.g., max 5 sick days per year)
- [ ] Display separate balances for each leave type
- [ ] Add leave type selector in request form (dropdown)
- [ ] Generate reports by leave type
- [ ] Enable admins to configure leave types and limits
- [ ] Add visual differentiation (icons/colors) per type

**Leave Types:**

| Type | Icon | Color | Default Limit | Accrual |
|------|------|-------|---------------|---------|
| Vacation | 🏖️ | Blue | 20 days/year | Yes |
| Sick | 🏥 | Red | 5 days/year | No (fixed) |
| Personal | 🏠 | Yellow | 3 days/year | No (fixed) |
| Other | 📋 | Gray | Unlimited | No |

**Acceptance Criteria:**
- ✅ Each leave type tracked independently
- ✅ Balances calculated correctly per type
- ✅ Sick leave doesn't accrue, resets Jan 1
- ✅ Calendar color-codes leave by type
- ✅ Reports show breakdown by type

---

#### 4.3 Conflict Detection & Warnings

**Priority:** P1 (High)
**User Story:** "As a manager, I want warnings when approving leave would leave team understaffed"

**Requirements:**
- [ ] Define conflict rules (e.g., max 20% of team off per day)
- [ ] Check conflicts when employee submits request (soft warning)
- [ ] Show conflict alert when manager reviews request (hard warning)
- [ ] Allow manager override with explanation required
- [ ] Display conflicting employees on calendar
- [ ] Add team coverage percentage indicator
- [ ] Send alert to admin when critical shortage detected

**Conflict Levels:**

| Level | Threshold | Action |
|-------|-----------|--------|
| **Green** | 0-10% of team off | No warning |
| **Yellow** | 11-20% of team off | Soft warning ("Team coverage low") |
| **Red** | 21%+ of team off | Hard warning ("Requires override") |

**Acceptance Criteria:**
- ✅ Conflicts detected in real-time during submission
- ✅ Manager sees clear warning before approving
- ✅ Override requires explanation (logged to audit trail)
- ✅ Admin notified of all overrides
- ✅ Configurable thresholds per team

---

#### 4.4 Reporting & Export

**Priority:** P2 (Medium)
**User Story:** "As an admin, I want to export leave data for accounting and compliance"

**Requirements:**
- [ ] Create `/admin/reports` page (admin role only)
- [ ] Generate CSV export of all leave records
- [ ] Add PDF export for formatted reports
- [ ] Support date range filtering (e.g., year-end 2025)
- [ ] Include employee filtering (export one employee or all)
- [ ] Add report templates: YTD summary, employee history, accrual audit
- [ ] Display report preview before export
- [ ] Email reports to admin (scheduled or on-demand)

**CSV Export Columns:**
- Employee Name
- Employee ID
- Leave Type
- Start Date
- End Date
- Duration (Days/Hours)
- Status
- Submitted Date
- Approved Date
- Approved By
- Current Balance

**Acceptance Criteria:**
- ✅ CSV export works for 100+ records
- ✅ PDF includes company branding (logo, colors)
- ✅ Reports generate in <5 seconds
- ✅ Exports downloadable on mobile
- ✅ Scheduled reports sent automatically monthly

---

#### 4.5 Edit & Delete Capabilities

**Priority:** P2 (Medium)
**User Story:** "As an admin, I want to edit employee records when mistakes happen"

**Requirements:**
- [ ] Add edit button to employee rows
- [ ] Enable editing: name, start date, annual entitlement
- [ ] Add edit button to leave records (admin only)
- [ ] Enable editing: dates, duration, status, leave type
- [ ] Log all edits to audit trail (who, when, what changed)
- [ ] Require confirmation before deleting
- [ ] Show edit history on employee profile
- [ ] Recalculate balances automatically after edits

**Acceptance Criteria:**
- ✅ Edits saved in <2 seconds
- ✅ Balances update immediately after edit
- ✅ Audit trail captures all changes
- ✅ Employees notified if their leave record edited
- ✅ Delete requires two-step confirmation

---

## Technical Requirements

### Architecture Overview

**Current State (Phase 2):**
```
┌──────────────┐
│   Browser    │ ← localStorage (temporary)
│  (React 18)  │
└──────────────┘
```

**Target State (Phase 3):**
```
┌──────────────────┐
│  Mobile Browser  │ ← PWA, Service Worker
│   (React 18)     │
└────────┬─────────┘
         │
         ↓ HTTPS
┌────────────────────────────────┐
│      Next.js 15 Server         │
│  ┌──────────────────────────┐  │
│  │    API Routes (Auth)     │  │
│  │  /api/employees          │  │
│  │  /api/leave-requests     │  │
│  │  /api/notifications      │  │
│  └──────────┬───────────────┘  │
└─────────────┼──────────────────┘
              │
              ↓
┌─────────────────────────────────┐
│      Supabase Backend           │
│  ┌────────────────────────────┐ │
│  │  PostgreSQL Database       │ │
│  │  - employees               │ │
│  │  - leave_records           │ │
│  │  - users                   │ │
│  │  - notifications           │ │
│  └────────────────────────────┘ │
│  ┌────────────────────────────┐ │
│  │  Supabase Auth             │ │
│  │  - Email/Password          │ │
│  │  - Magic Links             │ │
│  │  - Session Management      │ │
│  └────────────────────────────┘ │
│  ┌────────────────────────────┐ │
│  │  Supabase Realtime         │ │
│  │  - Live updates            │ │
│  │  - Push notifications      │ │
│  └────────────────────────────┘ │
└─────────────────────────────────┘
```

### Technology Stack

#### Frontend
- **Framework:** Next.js 15 with App Router (keep current)
- **UI Library:** React 18 (keep current)
- **Language:** TypeScript 5 with strict mode (keep current)
- **State Management:** React Context API + Zustand (add for global state)
- **UI Components:** Radix UI or Shadcn/ui (add for accessible mobile components)
- **Styling:** Tailwind CSS (migrate from vanilla CSS for faster mobile development)
- **Forms:** React Hook Form + Zod (add for validation)
- **Date Handling:** date-fns (add for calendar features)

#### Backend
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage (for file uploads, future)
- **Real-time:** Supabase Realtime (for live updates)
- **API Routes:** Next.js API routes (server-side logic)
- **Email:** SendGrid or Supabase Email (for notifications)

#### DevOps & Infrastructure
- **Hosting:** Vercel (Next.js optimized)
- **Database:** Supabase cloud (managed Postgres)
- **Domain:** Custom domain with HTTPS (required for PWA)
- **Analytics:** Vercel Analytics + PostHog (privacy-friendly)
- **Error Tracking:** Sentry
- **Monitoring:** Supabase dashboard + Vercel monitoring

#### Testing
- **Unit Tests:** Jest + React Testing Library
- **E2E Tests:** Playwright (mobile viewport testing)
- **Type Checking:** TypeScript compiler
- **Linting:** ESLint + Prettier

### Database Schema

#### Proposed Schema (Supabase/PostgreSQL)

```sql
-- Users table (managed by Supabase Auth)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'employee', -- 'employee', 'manager', 'admin'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Employees table
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  start_date DATE NOT NULL,
  annual_entitlement_days NUMERIC NOT NULL DEFAULT 20,
  manager_id UUID REFERENCES employees(id), -- Reports to
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leave types table (configurable)
CREATE TABLE leave_types (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL, -- 'vacation', 'sick', 'personal'
  color TEXT, -- Hex color for calendar
  icon TEXT, -- Emoji or icon name
  max_days_per_year NUMERIC, -- NULL = unlimited
  accrues BOOLEAN DEFAULT true, -- Does this type accrue over time?
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leave records table
CREATE TABLE leave_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  leave_type_id UUID REFERENCES leave_types(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  leave_mode TEXT NOT NULL DEFAULT 'days', -- 'days' or 'hours'
  days_taken NUMERIC DEFAULT 0,
  hours_taken NUMERIC DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES users(id),
  rejection_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL, -- 'leave_submitted', 'leave_approved', 'leave_rejected'
  related_leave_id UUID REFERENCES leave_records(id),
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit log table
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL, -- 'create', 'update', 'delete', 'approve', 'reject'
  table_name TEXT NOT NULL,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_leave_records_employee ON leave_records(employee_id);
CREATE INDEX idx_leave_records_status ON leave_records(status);
CREATE INDEX idx_leave_records_dates ON leave_records(start_date, end_date);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, read);
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/magic-link` - Passwordless login
- `POST /api/auth/logout` - End session
- `POST /api/auth/reset-password` - Password reset

#### Employees
- `GET /api/employees` - List all employees (admin/manager)
- `GET /api/employees/:id` - Get employee details
- `POST /api/employees` - Create new employee (admin)
- `PUT /api/employees/:id` - Update employee (admin)
- `DELETE /api/employees/:id` - Delete employee (admin)
- `GET /api/employees/:id/balance` - Get PTO balance

#### Leave Requests
- `GET /api/leave-requests` - List leave requests (filtered by role)
- `GET /api/leave-requests/:id` - Get request details
- `POST /api/leave-requests` - Submit new request
- `PUT /api/leave-requests/:id` - Update pending request
- `DELETE /api/leave-requests/:id` - Cancel/delete request
- `POST /api/leave-requests/:id/approve` - Approve request (manager)
- `POST /api/leave-requests/:id/reject` - Reject request (manager)

#### Calendar
- `GET /api/calendar?month=2025-12` - Get calendar data for month
- `GET /api/calendar/conflicts?date=2025-12-20` - Check conflicts for date

#### Notifications
- `GET /api/notifications` - Get user's notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `POST /api/notifications/subscribe` - Subscribe to push notifications

#### Reports
- `GET /api/reports/leave-summary?start=2025-01-01&end=2025-12-31` - Leave summary
- `GET /api/reports/employee/:id` - Employee leave history
- `POST /api/reports/export` - Generate CSV/PDF export

### Performance Requirements

- **API Response Time:** <100ms for 95th percentile
- **Page Load Time:** <2 seconds on 3G connection
- **Database Queries:** <50ms for standard queries
- **Real-time Updates:** <1 second latency for notifications
- **Mobile Performance:** Lighthouse score >90
- **Offline Support:** Core features work offline (view balance, history)

### Security Requirements

- **Authentication:** Email verification required for new accounts
- **Authorization:** Role-based access control (RLS in Supabase)
- **Data Encryption:** TLS 1.3 for all connections
- **Password Policy:** Min 8 characters, required complexity
- **Session Management:** 7-day expiration, refresh tokens
- **SQL Injection Prevention:** Parameterized queries only
- **XSS Prevention:** Input sanitization, Content Security Policy
- **CSRF Protection:** SameSite cookies, CSRF tokens
- **Rate Limiting:** Max 100 requests/minute per user
- **Audit Logging:** All data modifications logged

### Accessibility Requirements

- **WCAG 2.1 Level AA Compliance**
- **Screen Reader Support:** Semantic HTML, ARIA labels
- **Keyboard Navigation:** All features accessible via keyboard
- **Color Contrast:** Min 4.5:1 for normal text
- **Touch Targets:** Min 44×44px on mobile
- **Focus Indicators:** Visible focus states
- **Error Messages:** Clear, actionable error messages

---

## Success Metrics

### Key Performance Indicators (KPIs)

#### User Adoption Metrics

| Metric | Baseline | 3-Month Target | 6-Month Target |
|--------|----------|----------------|----------------|
| Daily Active Users (DAU) | N/A | 40% of employees | 60% of employees |
| Mobile Traffic % | 0% | 50% | 60% |
| PWA Installs | 0 | 30% of users | 50% of users |
| Weekly Engagement | N/A | 3 sessions/week avg | 4 sessions/week avg |

#### Workflow Efficiency Metrics

| Metric | Baseline (Spreadsheet) | 3-Month Target | 6-Month Target |
|--------|------------------------|----------------|----------------|
| Avg Time to Submit Request | 5 minutes | <1 minute | <30 seconds |
| Avg Approval Time | 2-3 days | <8 hours | <4 hours |
| Request Abandonment Rate | 20% (estimated) | <5% | <2% |
| Manager Response Rate | 85% | 95% | 98% |

#### Quality Metrics

| Metric | Baseline | 3-Month Target | 6-Month Target |
|--------|----------|----------------|----------------|
| Data Accuracy (PTO Balance) | 70% (manual errors) | 99% | 99.9% |
| Uptime | N/A | 99.5% | 99.9% |
| Zero Data Loss Incidents | N/A | 100% | 100% |
| User Satisfaction (CSAT) | N/A | 3.5/5 | 4.0/5 |

#### Business Impact Metrics

| Metric | Baseline | 3-Month Target | 6-Month Target |
|--------|----------|----------------|----------------|
| Admin Time Spent on PTO | 5 hrs/week | 2 hrs/week | 1 hr/week |
| Employee PTO-Related Questions | 20/week | 5/week | 2/week |
| Payroll Errors (PTO-related) | 2/month | 0/month | 0/month |
| Time Saved per Leave Request | 0 | 4 minutes | 8 minutes |

### User Satisfaction Goals

**User Satisfaction Survey (Post-Launch):**

Target responses after 3 months:
- "The mobile experience is excellent" → 70% agree
- "Approvals are much faster than before" → 80% agree
- "I always know my PTO balance" → 90% agree
- "I would recommend this to other companies" → 75% agree

**Net Promoter Score (NPS):**
- Target: 40+ (considered "good" for internal tools)

---

## Implementation Roadmap

### Timeline Overview

```
Month 1       Month 2       Month 3       Month 4       Month 5       Month 6
───────────────────────────────────────────────────────────────────────────────
│ PHASE 1   │  PHASE 2    │  PHASE 3    │  PHASE 4    │  PHASE 4    │ Polish  │
│ Foundation│  Mobile UI  │  Workflow   │  Enhanced   │  Enhanced   │ & Launch│
│           │             │             │  Features   │  Features   │         │
├───────────┼─────────────┼─────────────┼─────────────┼─────────────┼─────────┤
│ • DB Setup│ • Responsive│ • Manager   │ • Calendar  │ • Reports   │ • Beta  │
│ • Auth    │   Design    │   Dashboard │   View      │   Export    │   Test  │
│ • Migration│ • PWA Setup│ • Notifs    │ • Leave     │ • Conflict  │ • Bug   │
│ • API     │ • Components│ • Approval  │   Types     │   Detection │   Fixes │
│   Routes  │ • Forms     │   Flow      │ • Edit      │ • Polish    │ • Docs  │
│           │             │             │   Features  │             │ • Launch│
└───────────┴─────────────┴─────────────┴─────────────┴─────────────┴─────────┘
```

### Month 1: Foundation (Weeks 1-4)

**Week 1: Project Setup & Planning**
- [ ] Set up Supabase project and database
- [ ] Create database schema and tables
- [ ] Configure Supabase Auth
- [ ] Set up Vercel deployment pipeline
- [ ] Create project documentation

**Week 2-3: Database Migration**
- [ ] Build data migration script (localStorage → Supabase)
- [ ] Create API routes for employees and leave records
- [ ] Implement server-side validation
- [ ] Add Row Level Security (RLS) policies
- [ ] Test data integrity and performance

**Week 4: Authentication**
- [ ] Implement email/password auth
- [ ] Add magic link authentication
- [ ] Create user registration flow
- [ ] Build role assignment UI (admin only)
- [ ] Test auth flows on mobile and desktop

**Deliverables:**
- ✅ Supabase database live with migrated data
- ✅ Auth system functional
- ✅ API routes secured with RLS
- ✅ Zero data loss from migration

---

### Month 2: Mobile-First Redesign (Weeks 5-8)

**Week 5: Design System**
- [ ] Install and configure Tailwind CSS
- [ ] Set up Shadcn/ui component library
- [ ] Create mobile design tokens (colors, spacing, typography)
- [ ] Design bottom navigation pattern
- [ ] Create mobile mockups for key screens

**Week 6: Mobile Layout**
- [ ] Rebuild main dashboard with card-based layout
- [ ] Implement bottom sheet modals for forms
- [ ] Add responsive tables → cards on mobile
- [ ] Create mobile-optimized navigation
- [ ] Test on real devices (iOS + Android)

**Week 7: Forms & Interactions**
- [ ] Rebuild leave request form with mobile UX
- [ ] Add native date/time pickers
- [ ] Implement form validation with Zod
- [ ] Add haptic feedback for key actions
- [ ] Test form completion on one-handed mobile use

**Week 8: PWA & Polish**
- [ ] Create manifest.json and app icons
- [ ] Implement service worker for offline
- [ ] Add "Add to Home Screen" prompt
- [ ] Test PWA installation on iOS and Android
- [ ] Run Lighthouse audit and optimize

**Deliverables:**
- ✅ Fully responsive mobile interface
- ✅ PWA installable on iOS and Android
- ✅ Lighthouse mobile score >90
- ✅ All features usable with one thumb

---

### Month 3: Approval Workflow (Weeks 9-12)

**Week 9: Manager Dashboard**
- [ ] Create /manager/dashboard route
- [ ] Build pending requests view (card UI)
- [ ] Add approve/reject buttons with confirmation
- [ ] Implement bulk approve functionality
- [ ] Show employee balance in request cards

**Week 10: Notifications**
- [ ] Set up SendGrid or Supabase Email
- [ ] Create email templates for notifications
- [ ] Implement Web Push API for mobile notifications
- [ ] Build notification preferences page
- [ ] Add notification history/inbox

**Week 11: Real-time Updates**
- [ ] Integrate Supabase Realtime subscriptions
- [ ] Add live updates to manager dashboard
- [ ] Implement optimistic UI updates
- [ ] Test notification delivery (<30 sec latency)
- [ ] Add unread badge indicators

**Week 12: Testing & Refinement**
- [ ] End-to-end testing of approval flow
- [ ] Load testing (simulate 50 concurrent users)
- [ ] Bug fixes and polish
- [ ] User acceptance testing with 5 beta users
- [ ] Document approval workflow

**Deliverables:**
- ✅ Manager dashboard live and functional
- ✅ Email + push notifications working
- ✅ <4 hour average approval time
- ✅ 95%+ notification delivery rate

---

### Month 4: Enhanced Features (Weeks 13-16)

**Week 13: Calendar View**
- [ ] Research calendar libraries (FullCalendar vs custom)
- [ ] Build monthly calendar component
- [ ] Display approved leave on calendar
- [ ] Add color coding by leave type
- [ ] Implement month/week navigation

**Week 14: Leave Types**
- [ ] Create leave_types table
- [ ] Seed default leave types (vacation, sick, personal)
- [ ] Update leave request form with type selector
- [ ] Separate balance calculation by type
- [ ] Add leave type configuration UI (admin)

**Week 15: Conflict Detection**
- [ ] Define conflict rules (% of team off)
- [ ] Implement conflict checking logic
- [ ] Add warnings to request submission flow
- [ ] Show conflicts in manager dashboard
- [ ] Create override mechanism with logging

**Week 16: Edit Features**
- [ ] Add edit employee modal
- [ ] Add edit leave record modal (admin only)
- [ ] Implement audit logging for edits
- [ ] Test balance recalculation after edits
- [ ] Add edit history to employee profile

**Deliverables:**
- ✅ Calendar view showing team availability
- ✅ Multiple leave types supported
- ✅ Conflict warnings functional
- ✅ Edit capabilities with audit trail

---

### Month 5: Reporting & Polish (Weeks 17-20)

**Week 17: Reporting**
- [ ] Create /admin/reports page
- [ ] Build CSV export functionality
- [ ] Add PDF export with formatting
- [ ] Create report templates (YTD, employee history)
- [ ] Test exports with 100+ records

**Week 18: Advanced Filters**
- [ ] Add search functionality to employee list
- [ ] Implement filters (status, leave type, date range)
- [ ] Add sorting to tables (client-side)
- [ ] Create saved filter presets
- [ ] Test performance with filtering

**Week 19: Performance Optimization**
- [ ] Implement database query optimization
- [ ] Add caching for frequently accessed data
- [ ] Optimize bundle size (code splitting)
- [ ] Improve image loading (lazy loading)
- [ ] Run Lighthouse audit and fix issues

**Week 20: Accessibility Audit**
- [ ] Screen reader testing (NVDA, VoiceOver)
- [ ] Keyboard navigation testing
- [ ] Color contrast audit (WCAG 2.1 AA)
- [ ] Fix accessibility issues
- [ ] Add accessibility statement

**Deliverables:**
- ✅ CSV and PDF export working
- ✅ Advanced search and filters
- ✅ Lighthouse score >90 (desktop + mobile)
- ✅ WCAG 2.1 AA compliant

---

### Month 6: Beta Testing & Launch (Weeks 21-24)

**Week 21: Beta Program**
- [ ] Recruit 10 beta testers (mix of roles)
- [ ] Provide training session (30 min video)
- [ ] Collect daily feedback via Slack/email
- [ ] Create bug tracking board (GitHub Issues)
- [ ] Prioritize critical bugs

**Week 22: Bug Fixes**
- [ ] Fix all P0 (critical) bugs
- [ ] Fix 80% of P1 (high) bugs
- [ ] Defer P2 (medium) bugs to post-launch
- [ ] Re-test all major workflows
- [ ] Update documentation with learnings

**Week 23: Launch Prep**
- [ ] Create user onboarding guide (PDF + video)
- [ ] Write launch announcement email
- [ ] Set up monitoring and alerts (Sentry, Vercel)
- [ ] Create rollback plan (just in case)
- [ ] Final security review

**Week 24: Launch 🚀**
- [ ] Deploy to production
- [ ] Send launch announcement to all employees
- [ ] Monitor error rates and performance
- [ ] Provide live support (Slack channel)
- [ ] Collect initial feedback

**Post-Launch (Ongoing):**
- [ ] Weekly check-ins with users
- [ ] Monthly satisfaction surveys
- [ ] Quarterly feature planning
- [ ] Continuous bug fixes and improvements

**Deliverables:**
- ✅ Production app live and stable
- ✅ All beta bugs resolved
- ✅ User documentation complete
- ✅ Monitoring and alerts active

---

## Nice-to-Have Features

### Parking Lot (Post-6 Months)

These features are valuable but not critical for the initial 3-6 month roadmap. Prioritize based on user feedback after launch.

#### 1. Holiday Calendar Integration
**Problem:** Business day calculations currently exclude weekends only, not holidays
**Solution:** Integrate with public holiday APIs (e.g., Nager.Date API) or allow admin to define company holidays
**Impact:** More accurate leave duration calculations
**Effort:** Medium (1-2 weeks)
**Priority:** P2

#### 2. Year-End Carryover Automation
**Problem:** Manual process to reset/carry over PTO balances on Jan 1
**Solution:** Automated script runs on Jan 1 to apply carryover rules (e.g., max 5 days carried over)
**Impact:** Reduces admin workload, prevents errors
**Effort:** Medium (1-2 weeks)
**Priority:** P2

#### 3. Slack/Teams Integration
**Problem:** Managers might miss email/push notifications
**Solution:** Send leave requests directly to Slack/Teams channels
**Impact:** Faster approvals, better manager engagement
**Effort:** High (2-3 weeks)
**Priority:** P2

#### 4. Payroll System Integration
**Problem:** Admin must manually export data for payroll
**Solution:** Integrate with Gusto, ADP, or QuickBooks to sync leave data automatically
**Impact:** Eliminates double-entry, reduces errors
**Effort:** High (3-4 weeks per integration)
**Priority:** P3

#### 5. Advanced Analytics Dashboard
**Problem:** No insights into leave trends and patterns
**Solution:** Build analytics page with charts: leave by month, leave by employee, leave type breakdown
**Impact:** Better workforce planning
**Effort:** Medium (2 weeks)
**Priority:** P3

#### 6. Mobile Native Apps (iOS/Android)
**Problem:** PWA has limitations (e.g., iOS push notification restrictions)
**Solution:** Build native apps with React Native or Flutter
**Impact:** Better mobile experience, full push notification support
**Effort:** Very High (2-3 months)
**Priority:** P3

#### 7. Multi-Company / Multi-Location Support
**Problem:** Companies with multiple branches need separate instances
**Solution:** Add organization/location hierarchy to data model
**Impact:** Scalability for larger customers
**Effort:** Very High (1-2 months)
**Priority:** P3

#### 8. Automatic Probation Period Rules
**Problem:** New employees shouldn't request leave during first 90 days
**Solution:** Add probation period setting, block leave requests during that time
**Impact:** Enforces company policy automatically
**Effort:** Low (1 week)
**Priority:** P2

#### 9. Manager Delegation
**Problem:** Managers can't delegate approval authority when on vacation
**Solution:** Allow managers to assign temporary delegate
**Impact:** Prevents approval bottlenecks
**Effort:** Medium (1-2 weeks)
**Priority:** P2

#### 10. Time-Off Request Comments/Notes
**Problem:** Employees can't add context to leave requests
**Solution:** Add optional notes field to leave request form
**Impact:** Better communication, fewer follow-up questions
**Effort:** Low (1 week)
**Priority:** P1 (could be added sooner)

---

## Risks & Mitigation

### Technical Risks

#### Risk 1: Database Migration Failure

**Risk Level:** High
**Impact:** Critical (data loss)
**Probability:** Medium

**Description:** Migrating from localStorage to Supabase could result in data corruption or loss.

**Mitigation Strategies:**
1. **Pre-Migration Backup:** Export all localStorage data to CSV before migration
2. **Dual-Write Period:** Run localStorage and Supabase in parallel for 2 weeks
3. **Data Validation:** Compare localStorage vs Supabase data after migration
4. **Rollback Plan:** Keep localStorage code intact for quick rollback if needed
5. **Test Migration:** Run migration on test data first (100+ records)

**Contingency Plan:**
- If migration fails, revert to localStorage
- Extend timeline by 2 weeks to fix issues
- Consider hiring database consultant if problems persist

---

#### Risk 2: Poor Mobile Performance

**Risk Level:** Medium
**Impact:** High (user adoption)
**Probability:** Medium

**Description:** Mobile experience might be slow on older devices or slow connections.

**Mitigation Strategies:**
1. **Performance Budget:** Set max bundle size (200KB initial load)
2. **Real Device Testing:** Test on iPhone SE and budget Android devices
3. **Progressive Enhancement:** Core features work even if JS fails
4. **Image Optimization:** Use WebP format, lazy loading
5. **CDN:** Serve static assets from Vercel Edge Network

**Contingency Plan:**
- Identify slow features and defer to later phases
- Consider server-side rendering for critical pages
- Add "Lite Mode" toggle for slower devices

---

#### Risk 3: Authentication Issues

**Risk Level:** Medium
**Impact:** High (security, user frustration)
**Probability:** Low

**Description:** Supabase Auth might have bugs or edge cases we haven't considered.

**Mitigation Strategies:**
1. **Use Battle-Tested Library:** Supabase Auth is production-ready
2. **Thorough Testing:** Test all auth flows (register, login, magic link, reset)
3. **Fallback Option:** Email/password always available if magic link fails
4. **Clear Error Messages:** Guide users through auth issues
5. **Admin Override:** Admins can reset user passwords manually

**Contingency Plan:**
- If Supabase Auth is unreliable, switch to NextAuth.js
- Provide phone support during first week of launch

---

### User Adoption Risks

#### Risk 4: Low Manager Engagement

**Risk Level:** Medium
**Impact:** High (workflow bottleneck)
**Probability:** Medium

**Description:** Managers might not adopt new system, continuing to approve via text/email.

**Mitigation Strategies:**
1. **Executive Sponsorship:** Get owner/GM to mandate use
2. **Manager Training:** 30-minute personalized training session
3. **Gamification:** Leaderboard of fastest manager approvers
4. **Email Reminders:** Daily digest of pending requests
5. **Ease of Use:** Make approval literally one tap

**Contingency Plan:**
- If managers resist, assign admin to approve on their behalf temporarily
- Gather feedback on what would make them use it
- Consider financial incentive (e.g., $50 gift card for using system consistently)

---

#### Risk 5: Change Resistance from Employees

**Risk Level:** Low
**Impact:** Medium (slow adoption)
**Probability:** Medium

**Description:** Employees comfortable with spreadsheet might resist new system.

**Mitigation Strategies:**
1. **Clear Communication:** Explain "what's in it for me" (faster approvals, accurate balances)
2. **Incremental Rollout:** Start with enthusiastic early adopters
3. **Simple Onboarding:** 2-minute video tutorial
4. **Incentives:** Enter leave requesters into monthly raffle
5. **Responsive Support:** Slack channel for questions

**Contingency Plan:**
- Keep spreadsheet read-only for first month (reference only)
- Extend training period if needed
- One-on-one support for less tech-savvy employees

---

### Business Risks

#### Risk 6: Budget Overruns

**Risk Level:** Low
**Impact:** Medium (project delay)
**Probability:** Low

**Description:** Supabase or Vercel costs might exceed budget as usage grows.

**Mitigation Strategies:**
1. **Cost Estimation:** Calculate costs for 50 users upfront
2. **Supabase Free Tier:** Sufficient for <50 employees (500MB DB, 2GB storage)
3. **Vercel Free Tier:** Sufficient for low-traffic internal tool
4. **Monitoring:** Set up billing alerts at 50% and 80% of budget
5. **Optimization:** Implement caching and query optimization

**Expected Costs (50 employees):**
- Supabase: $0-25/month (likely free tier)
- Vercel: $0/month (free tier)
- SendGrid: $0/month (free tier, 100 emails/day)
- Domain: $15/year
- **Total: ~$5-30/month** (vs $400-750 for BambooHR)

**Contingency Plan:**
- If costs exceed $100/month, optimize database queries
- Consider self-hosting on cheaper VPS if needed

---

#### Risk 7: Scope Creep

**Risk Level:** High
**Impact:** High (missed timeline)
**Probability:** High

**Description:** Stakeholders might request additional features mid-development.

**Mitigation Strategies:**
1. **Clear PRD:** Document what's in-scope and out-of-scope upfront
2. **Change Control:** New feature requests go to "Parking Lot" for post-launch
3. **Weekly Demos:** Show progress to stakeholders, get alignment
4. **MVP Mindset:** Focus on core workflow, defer nice-to-haves
5. **Product Owner:** Designate one person as final decision-maker

**Contingency Plan:**
- If critical feature emerges, extend timeline or cut lower-priority feature
- Use 2-week buffer at end of roadmap for unexpected changes

---

## Appendix

### A. Glossary

- **PTO:** Paid Time Off (vacation days, sick days, etc.)
- **Accrual:** Gradual accumulation of PTO over time based on tenure
- **Pro-rated:** Adjusted proportionally (e.g., new employees accrue based on weeks worked)
- **Business Days:** Weekdays only (excludes Sat/Sun and optionally holidays)
- **RLS:** Row Level Security (database-level access control)
- **PWA:** Progressive Web App (web app that acts like native app)
- **Magic Link:** Passwordless login via email link
- **Bottom Sheet:** Mobile UI pattern (modal that slides up from bottom)
- **Haptic Feedback:** Vibration feedback on touch devices

### B. Competitive Analysis

| Feature | Leave Tracker | BambooHR | Gusto | Spreadsheet |
|---------|---------------|----------|-------|-------------|
| **Mobile-First UI** | ✅ Yes | ⚠️ Basic | ⚠️ Basic | ❌ No |
| **Construction Focus** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Cost (50 employees)** | $30/mo | $750/mo | $500/mo | $0 |
| **Approval Workflow** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| **Auto Calculations** | ✅ Yes | ✅ Yes | ✅ Yes | ⚠️ Manual |
| **Setup Time** | 1 day | 1 week | 2 weeks | 1 hour |
| **Learning Curve** | Low | High | High | Low |
| **Calendar View** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| **Email Notifications** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| **Payroll Integration** | ❌ No | ✅ Yes | ✅ Yes | ⚠️ Export |
| **Custom Leave Types** | ✅ Yes | ✅ Yes | ⚠️ Limited | ✅ Yes |

**Competitive Advantage:** Leave Tracker is the only solution optimized for small construction companies with mobile-first design and affordable pricing.

### C. User Flow Diagrams

#### Employee: Submit Leave Request

```
[Home Screen]
     ↓
[Tap "Request Leave" button]
     ↓
[Select Leave Type] → Vacation, Sick, Personal
     ↓
[Select Dates] → Native date picker
     ↓
[Confirm] → Shows days deducted from balance
     ↓
[Submit]
     ↓
[Push Notification] → "Request submitted to Jennifer (Manager)"
     ↓
[Wait for Approval]
     ↓
[Push Notification] → "Your leave (Dec 20-22) was approved!"
```

#### Manager: Approve Leave Request

```
[Push Notification] → "Carlos requested 3 days off (Dec 20-22)"
     ↓
[Tap Notification] → Opens request card
     ↓
[Review Details]
  - Employee: Carlos
  - Dates: Dec 20-22, 2025
  - Duration: 3 days
  - Balance: 12.5 days available
  - Conflicts: None
     ↓
[Decision]
     ↓            ↓
 [Approve]    [Reject]
     ↓            ↓
 [Confirm]  [Add Reason]
     ↓            ↓
[Success]    [Success]
     ↓            ↓
[Push to Carlos] → "Approved!" or "Declined: [reason]"
```

### D. FAQ

**Q: Why Supabase instead of Firebase or AWS?**
A: Supabase offers PostgreSQL (more powerful than Firestore), built-in Auth, real-time subscriptions, and generous free tier. Perfect for structured data like PTO records.

**Q: Why Next.js instead of React SPA?**
A: Next.js provides SEO, API routes (backend), server-side rendering, and excellent mobile performance. Already using Next.js 15.

**Q: Do we need a mobile app or is PWA enough?**
A: PWA is sufficient for MVP. Native app is overkill for internal tool. PWA works on all devices without app store hassle.

**Q: What happens if Vercel or Supabase goes down?**
A: Both have 99.9% uptime SLAs. We'll implement offline mode so users can view data during outages. Critical approvals can wait a few hours.

**Q: Can employees fake their PTO balance?**
A: No. All calculations happen server-side. Employees only see read-only balances. Only admins can edit.

**Q: What if we grow beyond 50 employees?**
A: System scales to 500+ employees easily. Supabase pricing scales gradually ($25/mo for 100 employees). We can revisit if we hit 100+.

**Q: Will this work for companies with complex leave policies?**
A: Yes. Multiple leave types, configurable accrual rules, and custom policies supported. If policy is extremely complex, may need custom development.

---

## Conclusion

This PRD outlines a **realistic 3-6 month roadmap** to transform Leave Tracker from a Phase 2 prototype into a **production-ready, mobile-first PTO management system** tailored for construction companies.

### Key Takeaways

1. **Mobile-first is non-negotiable** - Construction workers need phone access, not desktop
2. **Speed is the killer feature** - Approvals in <4 hours vs 2-3 days is transformative
3. **Keep it simple** - Resist scope creep, focus on core workflow
4. **Build on solid foundation** - Database + Auth + Mobile UI enables everything else
5. **Ship incrementally** - Launch with MVP, iterate based on feedback

### Next Steps

1. **Week 1:** Present PRD to stakeholders, get approval
2. **Week 2:** Set up Supabase project, begin database design
3. **Week 3:** Start frontend migration to Tailwind + mobile components
4. **Week 4:** Begin user research (interview 5 field workers, 3 managers)
5. **Week 5+:** Execute roadmap as outlined

### Success Criteria

After 6 months, we will have succeeded if:
- ✅ 60%+ of employees use the app weekly
- ✅ 60%+ of traffic comes from mobile devices
- ✅ Average approval time is <4 hours
- ✅ Zero data loss incidents
- ✅ User satisfaction score is 4.0+/5.0
- ✅ Admin time spent on PTO reduced from 5 hrs/week to <1 hr/week

**Let's build something construction teams will love.** 🚧📱✅

---

**Document Changelog:**
- v1.0 (Nov 2025): Initial PRD created
