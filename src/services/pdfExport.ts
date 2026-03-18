import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export const exportElementToPdf = async (elementId: string, fileName: string): Promise<void> => {
  const target = document.getElementById(elementId)
  if (!target) {
    throw new Error(`Unable to find export target: ${elementId}`)
  }

  const canvas = await html2canvas(target, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
  })

  const imageData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'pt', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height)
  const renderWidth = canvas.width * ratio
  const renderHeight = canvas.height * ratio
  const marginX = (pageWidth - renderWidth) / 2
  const marginY = 24

  pdf.addImage(imageData, 'PNG', marginX, marginY, renderWidth, renderHeight)
  pdf.save(fileName)
}
