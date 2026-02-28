import type { RowData } from "@/types/type";

export const generatePrintableBill = (rows: RowData[], totals: any, avgDiscount: string) => {
    const activeRows = rows.filter(row => row.productName);
    const date = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    const invoiceNo = "INV-" + Math.floor(100000 + Math.random() * 900000);

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice - ${invoiceNo}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; color: #333; }
        .header { text-align: center; border-bottom: 2px solid #00B4A5; padding-bottom: 10px; margin-bottom: 20px; }
        .pharma-name { font-size: 28px; font-weight: 900; color: #00B4A5; margin: 0; letter-spacing: -1px; }
        .details { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 13px; }
        .bill-to { display: flex; flex-direction: column; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background-color: #00B4A5; color: white; text-align: left; padding: 10px; font-size: 13px; }
        td { padding: 10px; border-bottom: 1px solid #eee; font-size: 13px; }
        .totals { margin-left: auto; width: 300px; }
        .total-row { display: flex; justify-content: space-between; padding: 5px 0; font-size: 14px; }
        .grand-total { border-top: 2px solid #00B4A5; margin-top: 10px; padding-top: 10px; font-weight: bold; font-size: 18px; color: #00B4A5; }
        .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 20px; }
        @media print {
          .no-print { display: none; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1 class="pharma-name">MEDISOFT PHARMACY</h1>
        <p style="margin: 5px 0; font-size: 12px;">123 Healthcare Tower, Medical Square, New Delhi - 110001</p>
        <p style="margin: 5px 0; font-size: 12px;">Contact: +91 98765 43210 | GSTIN: 07AAAAA0000A1Z5</p>
      </div>

      <div class="details">
        <div class="bill-to">
          <strong>BILL TO:</strong>
          <span>Walk-in Customer</span>
          <span>Contact: N/A</span>
        </div>
        <div style="text-align: right;">
          <div><strong>Invoice No:</strong> ${invoiceNo}</div>
          <div><strong>Date:</strong> ${date}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Batch</th>
            <th>Exp</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Disc%</th>
            <th>GST%</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${activeRows.map(row => `
            <tr>
              <td>${row.productName}</td>
              <td>${row.batch}</td>
              <td>${row.exp}</td>
              <td>${row.qty}</td>
              <td>${row.mrpS}</td>
              <td>${row.dis}</td>
              <td>${(parseFloat(row.sgst) + parseFloat(row.cgst)).toFixed(2)}</td>
              <td>${row.amount}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="totals">
        <div class="total-row">
          <span>Items Count:</span>
          <span>${totals.totalItems}</span>
        </div>
        <div class="total-row">
          <span>Total Quantity:</span>
          <span>${totals.totalQty}</span>
        </div>
        <div class="total-row">
          <span>M.R.P. Total:</span>
          <span>₹${totals.mrpValue}</span>
        </div>
        <div class="total-row">
          <span>Avg Discount:</span>
          <span>${avgDiscount}%</span>
        </div>
        <div class="total-row grand-total">
          <span>INVOICE VALUE:</span>
          <span>₹${totals.invoiceValue}</span>
        </div>
      </div>

      <div class="footer">
        <p>This is a computer generated invoice and does not require a physical signature.</p>
        <p><strong>Thank you for choosing Medisoft! Wish you a speedy recovery.</strong></p>
      </div>

      <script>
        window.onload = () => {
          window.print();
          // Optional: window.close(); 
        };
      </script>
    </body>
    </html>
  `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
    }
};
