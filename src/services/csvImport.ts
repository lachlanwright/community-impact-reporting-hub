import Papa from 'papaparse'
import type {
  CaseEngagement,
  Client,
  Donation,
  FundingGrant,
  ImportHistoryEntry,
  Incident,
  OutcomeMetric,
  Program,
  Referral,
  ReportingDataset,
  StaffMember,
  Volunteer,
} from '../types/domain'

const requiredHeaders: Record<string, string[]> = {
  clients: ['id', 'firstName', 'lastName', 'dateOfBirth', 'gender', 'cohort', 'referralSource', 'region', 'status', 'createdAt', 'updatedAt'],
  programs: ['id', 'name', 'category', 'region', 'capacity', 'enrolledCount', 'fundingSource', 'status', 'createdAt', 'updatedAt'],
  cases: ['id', 'clientId', 'programId', 'assignedStaffId', 'riskLevel', 'caseStatus', 'closureReason', 'openedAt', 'closedAt', 'attendanceRate', 'region', 'createdAt', 'updatedAt'],
  staff: ['id', 'fullName', 'role', 'team', 'region', 'activeCases', 'createdAt', 'updatedAt'],
  volunteers: ['id', 'fullName', 'region', 'hoursContributed', 'active', 'createdAt', 'updatedAt'],
  donations: ['id', 'donorName', 'amount', 'donationDate', 'campaign', 'region', 'fundingSource', 'createdAt', 'updatedAt'],
  grants: ['id', 'grantName', 'fundingSource', 'amountAwarded', 'amountUtilised', 'status', 'startDate', 'endDate', 'region', 'createdAt', 'updatedAt'],
  outcomes: ['id', 'clientId', 'programId', 'metricName', 'metricValue', 'metricTarget', 'measuredAt', 'region', 'createdAt', 'updatedAt'],
  incidents: ['id', 'caseId', 'severity', 'category', 'occurredAt', 'resolved', 'region', 'createdAt', 'updatedAt'],
  referrals: ['id', 'clientId', 'referralSource', 'referredProgramId', 'status', 'referralDate', 'region', 'createdAt', 'updatedAt'],
  locations: ['id', 'region', 'suburb', 'postcode', 'serviceSite', 'createdAt', 'updatedAt'],
}

const parseFile = async (file: File): Promise<Papa.ParseResult<Record<string, string>>> =>
  new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: resolve,
      error: reject,
    })
  })

const inferEntity = (fileName: string): keyof ReportingDataset | null => {
  const base = fileName.toLowerCase()
  const entity = (Object.keys(requiredHeaders) as Array<keyof ReportingDataset>).find((key) =>
    base.includes(key),
  )
  return entity ?? null
}

const mapRows = <T>(rows: Record<string, string>[], mapper: (row: Record<string, string>) => T): T[] =>
  rows.map((row) => mapper(row))

const toBool = (value: string): boolean => value.toLowerCase() === 'true'
const toNumber = (value: string): number => Number(value || 0)

export interface ImportResult {
  dataset: ReportingDataset
  history: ImportHistoryEntry[]
}

export const importCsvFiles = async (
  files: File[],
  existing: ReportingDataset,
): Promise<ImportResult> => {
  const nextDataset: ReportingDataset = {
    clients: [...existing.clients],
    programs: [...existing.programs],
    cases: [...existing.cases],
    staff: [...existing.staff],
    volunteers: [...existing.volunteers],
    donations: [...existing.donations],
    grants: [...existing.grants],
    outcomes: [...existing.outcomes],
    incidents: [...existing.incidents],
    referrals: [...existing.referrals],
    locations: [...existing.locations],
  }

  const history: ImportHistoryEntry[] = []

  for (const file of files) {
    const entity = inferEntity(file.name)

    if (!entity) {
      history.push({
        id: crypto.randomUUID(),
        fileName: file.name,
        entity: 'unknown',
        importedAt: new Date().toISOString(),
        rowCount: 0,
        status: 'Error',
        message: 'Could not infer entity from file name. Use names like clients.csv or cases.csv.',
      })
      continue
    }

    try {
      const result = await parseFile(file)
      const headers = result.meta.fields ?? []
      const missing = requiredHeaders[entity].filter((header) => !headers.includes(header))

      if (missing.length > 0) {
        history.push({
          id: crypto.randomUUID(),
          fileName: file.name,
          entity,
          importedAt: new Date().toISOString(),
          rowCount: 0,
          status: 'Error',
          message: `Missing required columns: ${missing.join(', ')}`,
        })
        continue
      }

      const rows = result.data

      switch (entity) {
        case 'clients':
          nextDataset.clients = mapRows(rows, (row) => ({
            id: row.id,
            firstName: row.firstName,
            lastName: row.lastName,
            dateOfBirth: row.dateOfBirth,
            gender: row.gender,
            cohort: row.cohort,
            referralSource: row.referralSource,
            region: row.region,
            status: row.status as Client['status'],
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }))
          break
        case 'programs':
          nextDataset.programs = mapRows(rows, (row) => ({ ...row, capacity: toNumber(row.capacity), enrolledCount: toNumber(row.enrolledCount) }) as Program)
          break
        case 'cases':
          nextDataset.cases = mapRows(rows, (row) => ({ ...row, attendanceRate: toNumber(row.attendanceRate), closedAt: row.closedAt || null }) as CaseEngagement)
          break
        case 'staff':
          nextDataset.staff = mapRows(rows, (row) => ({ ...row, activeCases: toNumber(row.activeCases) }) as StaffMember)
          break
        case 'volunteers':
          nextDataset.volunteers = mapRows(rows, (row) => ({ ...row, hoursContributed: toNumber(row.hoursContributed), active: toBool(row.active) }) as Volunteer)
          break
        case 'donations':
          nextDataset.donations = mapRows(rows, (row) => ({ ...row, amount: toNumber(row.amount) }) as Donation)
          break
        case 'grants':
          nextDataset.grants = mapRows(rows, (row) => ({ ...row, amountAwarded: toNumber(row.amountAwarded), amountUtilised: toNumber(row.amountUtilised) }) as FundingGrant)
          break
        case 'outcomes':
          nextDataset.outcomes = mapRows(rows, (row) => ({ ...row, metricValue: toNumber(row.metricValue), metricTarget: toNumber(row.metricTarget) }) as OutcomeMetric)
          break
        case 'incidents':
          nextDataset.incidents = mapRows(rows, (row) => ({ ...row, resolved: toBool(row.resolved) }) as Incident)
          break
        case 'referrals':
          nextDataset.referrals = mapRows(rows, (row) => ({
            id: row.id,
            clientId: row.clientId,
            referralSource: row.referralSource,
            referredProgramId: row.referredProgramId,
            status: row.status as Referral['status'],
            referralDate: row.referralDate,
            region: row.region,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }))
          break
        case 'locations':
          nextDataset.locations = mapRows(rows, (row) => ({
            id: row.id,
            region: row.region,
            suburb: row.suburb,
            postcode: row.postcode,
            serviceSite: row.serviceSite,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }))
          break
      }

      history.push({
        id: crypto.randomUUID(),
        fileName: file.name,
        entity,
        importedAt: new Date().toISOString(),
        rowCount: rows.length,
        status: 'Success',
        message: 'Imported successfully',
      })
    } catch (error) {
      history.push({
        id: crypto.randomUUID(),
        fileName: file.name,
        entity,
        importedAt: new Date().toISOString(),
        rowCount: 0,
        status: 'Error',
        message: error instanceof Error ? error.message : 'Unknown import error',
      })
    }
  }

  return {
    dataset: nextDataset,
    history,
  }
}
