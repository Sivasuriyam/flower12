// Minimal client-side CSV export — builds a CSV string from an array of
// objects and triggers a browser download via a Blob + temporary <a>.

function escapeCell(value) {
  const str = String(value ?? '')
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function toCsv(rows, columns) {
  const header = columns.map((c) => escapeCell(c.label)).join(',')
  const body = rows
    .map((row) => columns.map((c) => escapeCell(typeof c.value === 'function' ? c.value(row) : row[c.value])).join(','))
    .join('\n')
  return `${header}\n${body}`
}

export function downloadCsv(filename, rows, columns) {
  const csv = toCsv(rows, columns)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  triggerDownload(blob, `${filename}.csv`)
}

// Excel export — wraps an HTML table in the right MIME type. Opens natively
// in Excel/Sheets without needing any spreadsheet library as a dependency.
export function downloadExcel(filename, rows, columns) {
  const header = columns.map((c) => `<th style="background:#f4f6f8;text-align:left;padding:6px 10px;">${escapeHtml(c.label)}</th>`).join('')
  const body = rows
    .map((row) => {
      const cells = columns
        .map((c) => `<td style="padding:6px 10px;border:1px solid #e5e7eb;">${escapeHtml(String((typeof c.value === 'function' ? c.value(row) : row[c.value]) ?? ''))}</td>`)
        .join('')
      return `<tr>${cells}</tr>`
    })
    .join('')
  const html = `
    <html><head><meta charset="utf-8"></head>
    <body><table>${'<thead><tr>' + header + '</tr></thead>'}<tbody>${body}</tbody></table></body></html>
  `
  const blob = new Blob([html], { type: 'application/vnd.ms-excel' })
  triggerDownload(blob, `${filename}.xls`)
}

// PDF export via jsPDF — simple table-style text layout, no extra plugin.
export async function downloadPdf(filename, rows, columns, title) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt' })
  const marginX = 40
  let y = 50

  doc.setFontSize(16)
  doc.text(title ?? filename, marginX, y)
  y += 24

  const colWidth = (doc.internal.pageSize.getWidth() - marginX * 2) / columns.length
  doc.setFontSize(10)
  doc.setFont(undefined, 'bold')
  columns.forEach((c, i) => doc.text(String(c.label), marginX + i * colWidth, y))
  doc.setFont(undefined, 'normal')
  y += 8
  doc.setDrawColor(230)
  doc.line(marginX, y, doc.internal.pageSize.getWidth() - marginX, y)
  y += 16

  rows.forEach((row) => {
    if (y > doc.internal.pageSize.getHeight() - 50) {
      doc.addPage()
      y = 50
    }
    columns.forEach((c, i) => {
      const val = typeof c.value === 'function' ? c.value(row) : row[c.value]
      doc.text(String(val ?? ''), marginX + i * colWidth, y)
    })
    y += 20
  })

  doc.save(`${filename}.pdf`)
}

// Triggers the browser's native print dialog (from which the user can also
// choose "Save as PDF") for the current page.
export function printPage() {
  window.print()
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Single entry point used by <ExportMenu onExport={...}> handlers.
export function runExport(kind, { filename, rows, columns, title }) {
  if (kind === 'print') return printPage()
  if (kind === 'excel') return downloadExcel(filename, rows, columns)
  if (kind === 'pdf') return downloadPdf(filename, rows, columns, title)
  return downloadCsv(filename, rows, columns)
}
