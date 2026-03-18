import { subMonths } from 'date-fns'
import {
  ALL_FILTER_VALUE,
  type CaseEngagement,
  type Donation,
  type GlobalFilters,
  type OutcomeMetric,
  type ReportingDataset,
} from '../types/domain'
import { inDateRange } from '../utils/date'

export interface DashboardMetrics {
  activeClients: number
  newIntakes: number
  openCases: number
  closedCases: number
  referralVolume: number
  incidentsHighRisk: number
  attendanceAverage: number
  donationsYtd: number
  grantUtilisationRate: number
}

const filterByCommon = (
  dataset: ReportingDataset,
  filters: GlobalFilters,
): {
  cases: CaseEngagement[]
  donations: Donation[]
  outcomes: OutcomeMetric[]
} => {
  const filteredCases = dataset.cases.filter((caseItem) => {
    if (filters.region !== ALL_FILTER_VALUE && caseItem.region !== filters.region) {
      return false
    }
    if (filters.programId !== ALL_FILTER_VALUE && caseItem.programId !== filters.programId) {
      return false
    }
    return inDateRange(caseItem.openedAt, filters.fromDate, filters.toDate)
  })

  const filteredDonations = dataset.donations.filter((donation) => {
    if (filters.region !== ALL_FILTER_VALUE && donation.region !== filters.region) {
      return false
    }
    if (filters.fundingSource !== ALL_FILTER_VALUE && donation.fundingSource !== filters.fundingSource) {
      return false
    }
    return inDateRange(donation.donationDate, filters.fromDate, filters.toDate)
  })

  const filteredOutcomes = dataset.outcomes.filter((outcome) => {
    if (filters.region !== ALL_FILTER_VALUE && outcome.region !== filters.region) {
      return false
    }
    if (filters.programId !== ALL_FILTER_VALUE && outcome.programId !== filters.programId) {
      return false
    }
    return inDateRange(outcome.measuredAt, filters.fromDate, filters.toDate)
  })

  return {
    cases: filteredCases,
    donations: filteredDonations,
    outcomes: filteredOutcomes,
  }
}

export const computeDashboardMetrics = (
  dataset: ReportingDataset,
  filters: GlobalFilters,
): DashboardMetrics => {
  const { cases, donations } = filterByCommon(dataset, filters)

  const activeClients = dataset.clients.filter((client) => {
    if (filters.region !== ALL_FILTER_VALUE && client.region !== filters.region) {
      return false
    }
    if (filters.cohort !== ALL_FILTER_VALUE && client.cohort !== filters.cohort) {
      return false
    }
    return client.status === 'Active'
  }).length

  const newIntakes = dataset.clients.filter((client) =>
    inDateRange(client.createdAt, filters.fromDate, filters.toDate),
  ).length

  const openCases = cases.filter((item) => item.caseStatus === 'Open').length
  const closedCases = cases.filter((item) => item.caseStatus === 'Closed').length

  const referralVolume = dataset.referrals.filter((referral) => {
    if (filters.region !== ALL_FILTER_VALUE && referral.region !== filters.region) {
      return false
    }
    if (filters.programId !== ALL_FILTER_VALUE && referral.referredProgramId !== filters.programId) {
      return false
    }
    return inDateRange(referral.referralDate, filters.fromDate, filters.toDate)
  }).length

  const incidentsHighRisk = dataset.incidents.filter((incident) => {
    if (filters.region !== ALL_FILTER_VALUE && incident.region !== filters.region) {
      return false
    }
    return incident.severity === 'High' && inDateRange(incident.occurredAt, filters.fromDate, filters.toDate)
  }).length

  const attendanceAverage =
    cases.length > 0 ? Math.round(cases.reduce((sum, item) => sum + item.attendanceRate, 0) / cases.length) : 0

  const donationsYtd = donations.reduce((sum, donation) => sum + donation.amount, 0)

  const grantTotal = dataset.grants.reduce((sum, grant) => sum + grant.amountAwarded, 0)
  const grantUtilised = dataset.grants.reduce((sum, grant) => sum + grant.amountUtilised, 0)
  const grantUtilisationRate = grantTotal > 0 ? Math.round((grantUtilised / grantTotal) * 100) : 0

  return {
    activeClients,
    newIntakes,
    openCases,
    closedCases,
    referralVolume,
    incidentsHighRisk,
    attendanceAverage,
    donationsYtd,
    grantUtilisationRate,
  }
}

export const buildMonthlyDemandTrend = (dataset: ReportingDataset): Array<{ month: string; demand: number }> => {
  const start = subMonths(new Date(), 11)
  const points: Array<{ month: string; demand: number }> = []

  for (let index = 0; index < 12; index += 1) {
    const monthDate = subMonths(new Date(), 11 - index)
    const label = monthDate.toLocaleDateString('en-AU', { month: 'short' })
    const count = dataset.referrals.filter((referral) => {
      const referralDate = new Date(referral.referralDate)
      return (
        referralDate.getFullYear() === monthDate.getFullYear() && referralDate.getMonth() === monthDate.getMonth()
      )
    }).length

    points.push({ month: label, demand: count + Math.max(0, Math.round((monthDate.getTime() - start.getTime()) / 1e10)) })
  }

  return points
}

export const buildOutcomeByRegion = (
  dataset: ReportingDataset,
): Array<{ region: string; value: number; target: number }> => {
  const grouped = new Map<string, { value: number; target: number }>()

  dataset.outcomes.forEach((outcome) => {
    const current = grouped.get(outcome.region) ?? { value: 0, target: 0 }
    current.value += outcome.metricValue
    current.target += outcome.metricTarget
    grouped.set(outcome.region, current)
  })

  return Array.from(grouped.entries()).map(([region, metric]) => ({
    region,
    value: metric.value,
    target: metric.target,
  }))
}
