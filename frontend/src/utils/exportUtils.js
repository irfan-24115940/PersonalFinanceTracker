/**
 * Export Utilities
 * CSV, Excel (XLSX via SheetJS), and PDF export
 */

import { formatCurrency } from './formatCurrency';
import { formatDateShort } from './formatDate';

/**
 * Export data to CSV
 * @param {Array} data - Array of transaction objects
 * @param {string} filename - Filename without extension
 */
export const exportToCSV = (data, filename = 'laporan') => {
  if (!data || data.length === 0) {
    alert('Tidak ada data untuk diekspor');
    return;
  }

  const headers = ['Tanggal', 'Nama', 'Kategori', 'Jenis', 'Nominal', 'Status', 'Catatan'];
  const rows = data.map(t => [
    t.tanggal || '',
    t.nama || '',
    t.kategori || '',
    t.jenis || '',
    t.nominal || 0,
    t.status || '',
    t.catatan || '',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const BOM = '\uFEFF'; // UTF-8 BOM for Excel compatibility
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Print a report
 * @param {Array} transactions - Transactions to print
 * @param {object} summary - Summary data
 */
export const printReport = (transactions, summary) => {
  const printWindow = window.open('', '_blank');
  
  const html = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Laporan Keuangan</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #0f172a; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #6366f1; padding-bottom: 20px; }
        .header h1 { font-size: 24px; color: #6366f1; font-weight: 700; }
        .header p { color: #64748b; font-size: 14px; margin-top: 4px; }
        .summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
        .summary-card { padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; text-align: center; }
        .summary-card .label { font-size: 12px; color: #64748b; margin-bottom: 6px; text-transform: uppercase; }
        .summary-card .value { font-size: 18px; font-weight: 700; }
        .income { color: #10b981; }
        .expense { color: #ef4444; }
        .balance { color: #6366f1; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { background: #f8fafc; padding: 10px 12px; text-align: left; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0; }
        td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; }
        tr:hover td { background: #f8fafc; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #94a3b8; }
        @media print {
          body { padding: 20px; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>💰 Laporan Keuangan Pribadi</h1>
        <p>Periode: ${summary?.month || '-'}/${summary?.year || '-'} | Dicetak: ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>
      
      <div class="summary">
        <div class="summary-card">
          <div class="label">Total Pemasukan</div>
          <div class="value income">${formatCurrency(summary?.totalIncome)}</div>
        </div>
        <div class="summary-card">
          <div class="label">Total Pengeluaran</div>
          <div class="value expense">${formatCurrency(summary?.totalExpense)}</div>
        </div>
        <div class="summary-card">
          <div class="label">Selisih</div>
          <div class="value balance">${formatCurrency(summary?.balance)}</div>
        </div>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Nama</th>
            <th>Kategori</th>
            <th>Jenis</th>
            <th>Nominal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${transactions.map(t => `
            <tr>
              <td>${formatDateShort(t.tanggal)}</td>
              <td>${t.nama || '-'}</td>
              <td>${t.kategori || '-'}</td>
              <td style="color: ${t.jenis === 'Pemasukan' ? '#10b981' : '#ef4444'}">${t.jenis}</td>
              <td style="font-weight: 600">${formatCurrency(t.nominal)}</td>
              <td>${t.status || '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      
      <div class="footer">
        <p>Total ${transactions.length} transaksi | Personal Finance Tracker</p>
      </div>
      
      <script>window.onload = () => { window.print(); window.close(); }</script>
    </body>
    </html>
  `;
  
  printWindow.document.write(html);
  printWindow.document.close();
};

/**
 * Export to JSON (for backup)
 */
export const exportToJSON = (data, filename = 'backup') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};
