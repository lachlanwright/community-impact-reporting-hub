export type DemoRole = 'Admin' | 'Operations Manager' | 'Executive' | 'Board Member'

export interface Client {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  cohort: string
  referralSource: string
  region: string
  status: 'Active' | 'Inactive' | 'Closed'
  createdAt: string
  updatedAt: string
}

export interface Program {
  id: string
  name: string
  category: string
  region: string
  capacity: number
  enrolledCount: number
  fundingSource: string
  status: 'Active' | 'Paused' | 'Closed'
  createdAt: string
  updatedAt: string
}

export interface CaseEngagement {
  id: string
  clientId: string
  programId: string
  assignedStaffId: string
  riskLevel: 'Low' | 'Medium' | 'High'
  caseStatus: 'Open' | 'Closed'
  closureReason: string
  openedAt: string
  closedAt: string | null
  attendanceRate: number
  region: string
  createdAt: string
  updatedAt: string
}

export interface StaffMember {
  id: string
  fullName: string
  role: string
  team: string
  region: string
  activeCases: number
  createdAt: string
  updatedAt: string
}

export interface Volunteer {
  id: string
  fullName: string
  region: string
  hoursContributed: number
  active: boolean
  createdAt: string
  updatedAt: string
}

export interface Donation {
  id: string
  donorName: string
  amount: number
  donationDate: string
  campaign: string
  region: string
  fundingSource: string
  createdAt: string
  updatedAt: string
}

export interface FundingGrant {
  id: string
  grantName: string
  fundingSource: string
  amountAwarded: number
  amountUtilised: number
  status: 'Active' | 'Pending' | 'Closed'
  startDate: string
  endDate: string
  region: string
  createdAt: string
  updatedAt: string
}

export interface OutcomeMetric {
  id: string
  clientId: string
  programId: string
  metricName: string
  metricValue: number
  metricTarget: number
  measuredAt: string
  region: string
  createdAt: string
  updatedAt: string
}

export interface Incident {
  id: string
  caseId: string
  severity: 'Low' | 'Medium' | 'High'
  category: string
  occurredAt: string
  resolved: boolean
  region: string
  createdAt: string
  updatedAt: string
}

export interface Referral {
  id: string
  clientId: string
  referralSource: string
  referredProgramId: string
  status: 'New' | 'Accepted' | 'Declined'
  referralDate: string
  region: string
  createdAt: string
  updatedAt: string
}

export interface Location {
  id: string
  region: string
  suburb: string
  postcode: string
  serviceSite: string
  createdAt: string
  updatedAt: string
}

export interface ImportHistoryEntry {
  id: string
  fileName: string
  entity: string
  importedAt: string
  rowCount: number
  status: 'Success' | 'Error'
  message: string
}

export interface ReportingDataset {
  clients: Client[]
  programs: Program[]
  cases: CaseEngagement[]
  staff: StaffMember[]
  volunteers: Volunteer[]
  donations: Donation[]
  grants: FundingGrant[]
  outcomes: OutcomeMetric[]
  incidents: Incident[]
  referrals: Referral[]
  locations: Location[]
}

export interface GlobalFilters {
  fromDate: string
  toDate: string
  region: string
  programId: string
  cohort: string
  fundingSource: string
}

export const ALL_FILTER_VALUE = 'ALL'

export const DEFAULT_FILTERS: GlobalFilters = {
  fromDate: '',
  toDate: '',
  region: ALL_FILTER_VALUE,
  programId: ALL_FILTER_VALUE,
  cohort: ALL_FILTER_VALUE,
  fundingSource: ALL_FILTER_VALUE,
}
