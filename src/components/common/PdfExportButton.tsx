import { useState } from 'react'
import { exportElementToPdf } from '../../services/pdfExport'

interface PdfExportButtonProps {
  targetId: string
  fileName: string
}

export const PdfExportButton = ({ targetId, fileName }: PdfExportButtonProps) => {
  const [working, setWorking] = useState(false)

  const handleExport = async () => {
    setWorking(true)
    try {
      await exportElementToPdf(targetId, fileName)
    } finally {
      setWorking(false)
    }
  }

  return (
    <button type="button" className="btn-primary" onClick={() => void handleExport()} disabled={working}>
      {working ? 'Generating PDF...' : 'Export to PDF'}
    </button>
  )
}
